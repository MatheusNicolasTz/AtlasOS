/** Re-mounts per navigation — gives every page a subtle, GPU-cheap enter fade. */
export default function PageTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="page-enter">{children}</div>;
}
