import { PropsWithChildren } from "react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { useAppState } from "@/state/AppStateContext";

export function AppLayout({ children }: PropsWithChildren) {
  const { state, dispatch } = useAppState();

  return (
    <div className="layout">
      <aside className={`sidebar ${state.sidebarOpen ? "" : "collapsed"}`}>
        <div className="sidebar-brand">Candidate Test</div>
        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            Dashboard
          </NavLink>
          <NavLink to="/projects" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            Projects
          </NavLink>
        </nav>
      </aside>

      <div className="content-shell">
        <header className="header">
          <Button
            variant="secondary"
            onClick={() => dispatch({ type: "toggle_sidebar" })}
            aria-label="Toggle sidebar"
          >
            Toggle Menu
          </Button>
          <h1 className="header-title">Technical Test Starter</h1>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
