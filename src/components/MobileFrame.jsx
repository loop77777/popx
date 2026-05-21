export default function MobileFrame({ children }) {
  // Keeps the interface constrained to the XD mobile viewport.
  return <main className="mobile-frame">{children}</main>;
}
