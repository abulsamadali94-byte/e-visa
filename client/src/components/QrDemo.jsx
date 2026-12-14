export default function QrDemo() {
  // Decorative, non-functional QR-like graphic. It does not encode real data.
  const size = 21;
  const cells = [];
  const on = (r, c) => {
    const finder = (rr, cc, or, oc) => {
      const r0 = rr - or, c0 = cc - oc;
      if (r0 < 0 || r0 > 6 || c0 < 0 || c0 > 6) return null;
      if (r0 === 0 || r0 === 6 || c0 === 0 || c0 === 6) return true;
      if (r0 >= 2 && r0 <= 4 && c0 >= 2 && c0 <= 4) return true;
      return false;
    };
    const f1 = finder(r, c, 0, 0);
    const f2 = finder(r, c, 0, size - 7);
    const f3 = finder(r, c, size - 7, 0);
    if (f1 !== null) return f1;
    if (f2 !== null) return f2;
    if (f3 !== null) return f3;
    if ((r === 7 && c < 8) || (c === 7 && r < 8)) return false;
    if ((r === 7 && c >= size - 8) || (c === size - 8 && r < 8)) return false;
    if ((r === size - 8 && c < 8) || (c === 7 && r >= size - 8)) return false;
    if (r === 6 && c % 2 === 0) return true;
    if (c === 6 && r % 2 === 0) return true;
    const n = (r * 31 + c * 17 + (r * c) % 7) % 5;
    return n === 0 || n === 2;
  };
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (on(r, c)) cells.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" />);
    }
  }
  return (
    <div className="qr-wrap" aria-label="Demo QR graphic (non-functional)">
      <svg
        className="qr-svg"
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="Decorative demo QR-style graphic. Not a real QR code."
        shapeRendering="crispEdges"
      >
        <rect width={size} height={size} fill="#ffffff" />
        <g fill="#292929">{cells}</g>
      </svg>
    </div>
  );
}
