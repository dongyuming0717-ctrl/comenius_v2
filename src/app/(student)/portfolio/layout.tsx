// Navigation is handled by the main BridgeU sidebar.
// This layout provides consistent padding for all portfolio sub-pages.
export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <div className="p-5">{children}</div>;
}
