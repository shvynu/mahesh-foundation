/**
 * Re-mounts on every navigation, replaying a CSS fade/slide. Pure CSS (no JS gate) so server-rendered
 * content is visible immediately - better LCP and works before hydration.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
