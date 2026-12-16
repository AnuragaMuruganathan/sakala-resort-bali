type P = { n: string; alt: string; w: number; h: number; sizes?: string; className?: string; pos?: string; eager?: boolean };
/** Responsive, locally optimised photograph. Intrinsic size is always set, so nothing shifts. */
export default function Pic({ n, alt, w, h, sizes = "100vw", className, pos, eager }: P) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/img/${n}.webp`} srcSet={`/img/${n}-640.webp 640w, /img/${n}.webp ${w}w`} sizes={sizes}
      width={w} height={h} alt={alt} className={className} style={pos ? { objectPosition: pos } : undefined}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
    />
  );
}
