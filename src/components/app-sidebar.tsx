import { Link, useRouterState } from "@tanstack/react-router";
import {
  CalendarCheck,
  Gauge,
  LifeBuoy,
  Package,
  PieChart,
  Users,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { title: "Dashboard", to: "/dashboard", icon: Gauge },
  { title: "Customers & Vehicles", to: "/customers", icon: Users },
  { title: "Service Bookings", to: "/bookings", icon: CalendarCheck },
  { title: "Inventory & Billing", to: "/inventory", icon: Package },
  { title: "Reports", to: "/reports", icon: PieChart },
] as const;

/** Dark navigation rail. Collapses to an icon strip on desktop. */
export function AppSidebar({
  collapsed,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div
        className={cn(
          "flex h-16 items-center gap-3 border-b border-sidebar-border px-4",
          collapsed && "justify-center px-0",
        )}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <Wrench className="size-5" />
        </span>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold">AutoServe</p>
            <p className="truncate text-[11px] text-sidebar-muted">Service Management</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {!collapsed && (
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-sidebar-muted">
            Workspace
          </p>
        )}
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              title={item.title}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                collapsed && "justify-center px-0",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-muted hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-sidebar-primary" />
              )}
              <item.icon
                className={cn("size-4.5 shrink-0", active && "text-sidebar-primary")}
              />
              {!collapsed && <span className="truncate">{item.title}</span>}
            </Link>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="m-3 rounded-2xl border border-sidebar-border bg-sidebar-accent/50 p-4">
          <LifeBuoy className="size-5 text-sidebar-primary" />
          <p className="mt-2 text-sm font-semibold">Service bay status</p>
          <p className="mt-1 text-xs text-sidebar-muted">3 of 5 bays occupied today.</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sidebar-border">
            <div className="h-full w-3/5 rounded-full bg-sidebar-primary" />
          </div>
        </div>
      )}
    </div>
  );
}
