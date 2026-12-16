"use client";
import { useEffect, useRef, type RefObject } from "react";

/**
 * A photograph rebuilt as a 3D scene: every pixel is ray-marched against the depth map of the
 * real place, so the camera can drift and push in while near palms pass in front of far towers.
 * R of the depth texture is nearness, G marks the water surface.
 */
const VERT = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
varying vec2 v;uniform sampler2D A,B,D;uniform vec2 uView,uCover,uFocus;uniform float uZoom,uT,uTime,uTwo;
vec2 at(vec2 u,float d){return uFocus+(u-uFocus)/(1.+uZoom*(.15+d))-uView*(d-.3);}
float dep(vec2 u){return texture2D(D,u).r;}
void main(){
  vec2 u=vec2(v.x,1.-v.y);
  u=uFocus+(u-vec2(.5))*uCover; 
  float st=1./30.,d=1.,pd=1.,pg=1.;vec2 q=u;
  for(int i=0;i<31;i++){
    q=at(u,d);float g=d-dep(q);
    if(g<=0.){float k=pg/(pg-g+1e-5);d=mix(pd,d,clamp(k,0.,1.));q=at(u,d);break;}
    pd=d;pg=g;d-=st;
  }
  q=clamp(q,vec2(.002),vec2(.998));
  float w=texture2D(D,q).g;
  float far=1./(.12+max(q.y-.55,0.)*2.4);
  float r1=sin(q.y*150.*far*.42+uTime*1.7+sin(q.x*42.+uTime*.6)*1.8);
  float r2=sin(q.y*260.*far*.36-uTime*2.1+sin(q.x*71.-uTime*.8)*1.4);
  vec2 rip=vec2(r1*.0016+r2*.0009,r2*.0011)*w;
  vec3 a=texture2D(A,q+rip).rgb;vec3 c=a;
  if(uTwo>.5){
    vec3 b=texture2D(B,q+rip).rgb;
    float lum=dot(b,vec3(.3,.59,.11));
    float k=smoothstep(0.,1.,clamp(uT*1.5-(1.-q.y)*.12-lum*.28,0.,1.));
    c=mix(b,a,k);
    float dawn=4.*uT*(1.-uT);
    float sky=smoothstep(.5,.05,dep(q)+max(q.y-.42,0.)*2.);
    float glow=exp(-pow((q.y-.36)*4.2,2.));
    c+=dawn*vec3(.30,.13,.02)*glow*(.35+.65*sky)*.8;
    c*=mix(vec3(1.),vec3(1.06,.98,.9),dawn*.7);
  }
  c+=w*pow(max(r1*r2,0.),5.)*vec3(.22,.2,.17);
  gl_FragColor=vec4(c,1.);
}`;

type Props = {
  a: string; b?: string; depth: string; time?: RefObject<number>; focus?: [number, number];
  strength?: number; zoom?: number; aspect?: number; label: string;
  /** File suffix of lighter textures for small screens. */ small?: string;
};

export default function DepthPhoto({ a, b, depth, time, focus = [0.5, 0.5], strength = 0.03, zoom = 0.2, aspect = 1.5, label, small }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const box = cv.parentElement!;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mk = (t: number, s: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram()!;
    const vs = mk(gl.VERTEX_SHADER, VERT), fs = mk(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getShaderInfoLog(fs)); return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p");
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(pr, n);
    const u = { view: U("uView"), cover: U("uCover"), focus: U("uFocus"), zoom: U("uZoom"), t: U("uT"), time: U("uTime"), two: U("uTwo") };
    ["A", "B", "D"].forEach((n, i) => gl.uniform1i(U(n), i));
    gl.uniform1f(u.two, b ? 1 : 0);

    let alive = true, raf = 0, visible = false, ready = false, moving = false;
    const load = (src: string, unit: number) => new Promise<void>((ok, no) => {
      const im = new Image(); im.decoding = "async";
      im.onload = () => {
        if (!alive) return;
        gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        ok();
      };
      im.onerror = no; im.src = src;
    });

    const size = () => {
      const r = box.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.25 : 1.5);
      cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, cv.width, cv.height);
      const ca = r.width / r.height, over = 0.94;
      const cx = ca > aspect ? over : (ca / aspect) * over, cy = ca > aspect ? (aspect / ca) * over : over;
      gl.uniform2f(u.cover, cx, cy);
      const cl = (f: number, c: number) => Math.min(1 - c / 2 - 0.02, Math.max(c / 2 + 0.02, f));
      gl.uniform2f(u.focus, cl(focus[0], cx), cl(focus[1], cy));
      if (ready && !moving) draw(0);
    };
    let px = 0, py = 0, x = 0, y = 0, z = 0;
    const onMove = (e: PointerEvent) => { const r = box.getBoundingClientRect(); px = ((e.clientX - r.left) / r.width - 0.5) * 2; py = ((e.clientY - r.top) / r.height - 0.5) * 2; };
    const onLeave = () => { px = py = 0; };
    const draw = (ms: number) => {
      const s = ms / 1000;
      const r = box.getBoundingClientRect();
      const sc = Math.max(-1, Math.min(1, (innerHeight / 2 - (r.top + r.height / 2)) / innerHeight));
      x += (px * 0.75 + Math.sin(s * 0.42) * 0.6 - x) * 0.045; y += (py * 0.5 + Math.cos(s * 0.31) * 0.25 - y) * 0.045;
      z += (Math.max(0, sc) * 1.6 + 0.12 + (time?.current ?? 0) * 0.7 - z) * 0.08;
      if (still) { x = y = 0; z = 0; }
      gl.uniform2f(u.view, x * strength, y * strength * 0.6); gl.uniform1f(u.zoom, z * zoom);
      gl.uniform1f(u.t, time?.current ?? 1); gl.uniform1f(u.time, still ? 0 : s);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (ms: number) => { if (!visible || !alive) { moving = false; return; } draw(ms); raf = requestAnimationFrame(loop); };
    const start = () => { if (ready && visible && !moving && !document.hidden) { moving = true; raf = requestAnimationFrame(loop); } };

    let begun = false;
    const begin = () => {
      if (begun) return; begun = true;
      const pick = (f: string) => (small && innerWidth < 900 ? f.replace(".webp", `${small}.webp`) : f);
      Promise.all([load(pick(a), 0), b ? load(pick(b), 1) : null, load(depth, 2)]).then(() => {
        if (!alive) return; ready = true; size(); draw(0); cv.dataset.on = "1"; start();
        box.dispatchEvent(new CustomEvent("depth-ready"));
      }).catch(() => {});
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if ("requestIdleCallback" in window) requestIdleCallback(begin, { timeout: 1500 }); else setTimeout(begin, 300); } const r = e.intersectionRatio > 0; visible = r; if (r) start(); else { cancelAnimationFrame(raf); moving = false; } }, { rootMargin: "300px" });
    io.observe(box);
    const ro = new ResizeObserver(size); ro.observe(box);
    const vis = () => { if (document.hidden) { cancelAnimationFrame(raf); moving = false; } else start(); };
    document.addEventListener("visibilitychange", vis);
    if (!still) { box.addEventListener("pointermove", onMove, { passive: true }); box.addEventListener("pointerleave", onLeave); }
    return () => {
      alive = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", vis);
      box.removeEventListener("pointermove", onMove); box.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <canvas ref={ref} className="depth" role="img" aria-label={label} />;
}
