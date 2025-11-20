import type { FC, ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
};

const navItems = [
  { label: "Mission Control", shortcut: "⌘1" },
  { label: "Experiments", shortcut: "⌘2" },
  { label: "Pipelines", shortcut: "⌘3" },
  { label: "Insights", shortcut: "⌘4" }
];

const AppShell: FC<AppShellProps> = ({ children }) => (
  <div className="min-h-screen bg-light">
    <header className="sticky top-0 z-20 bg-light/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-dark text-white font-semibold">
            DS
          </span>
          <div>
            <p className="text-sm font-semibold text-dark">DataSphere</p>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Autonomous Analytics Mesh
            </p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
          {navItems.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-2 rounded-full border border-transparent px-4 py-2 hover:border-primary/40 hover:text-primary transition-colors"
            >
              {item.label}
              <span className="text-[11px] text-slate-400">{item.shortcut}</span>
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-primary hover:text-primary transition-colors">
            AI brief
          </button>
          <button className="rounded-full bg-dark px-4 py-2 text-sm font-semibold text-white shadow-card hover:bg-slate-900 transition-colors">
            Sync data
          </button>
        </div>
      </div>
    </header>
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10">{children}</main>
    <footer className="mx-auto max-w-6xl px-6 pb-10 text-xs text-slate-400 uppercase tracking-wide">
      © {new Date().getFullYear()} DataSphere Intelligence Collective
    </footer>
  </div>
);

export default AppShell;
