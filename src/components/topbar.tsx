import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Bell,
  Car,
  CalendarCheck,
  ChevronLeft,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  User,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { AppSidebar } from "@/components/app-sidebar";
import { useTheme } from "@/hooks/use-theme";
import { useAppState } from "@/lib/store";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const TONE_CLASS = {
  info: "bg-info/12 text-info",
  warn: "bg-warning/15 text-warning",
  success: "bg-success/12 text-success",
  danger: "bg-destructive/12 text-destructive",
};

/** Top bar: global search across customers/vehicles/bookings, notifications, avatar. */
export function Topbar({
  collapsed,
  onToggleCollapse,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
}) {
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const state = useAppState();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 1) return [];
    const out: { label: string; sub: string; to: string; icon: typeof User }[] = [];
    state.customers
      .filter((c) => `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(term))
      .slice(0, 4)
      .forEach((c) => out.push({ label: c.name, sub: c.email, to: "/customers", icon: UserRound }));
    state.vehicles
      .filter((v) => `${v.plate} ${v.make} ${v.model}`.toLowerCase().includes(term))
      .slice(0, 4)
      .forEach((v) =>
        out.push({ label: v.plate, sub: `${v.make} ${v.model}`, to: "/customers", icon: Car }),
      );
    state.bookings
      .filter((b) => `${b.id} ${b.serviceType} ${b.mechanic}`.toLowerCase().includes(term))
      .slice(0, 4)
      .forEach((b) =>
        out.push({ label: b.id, sub: b.serviceType, to: "/bookings", icon: CalendarCheck }),
      );
    return out.slice(0, 8);
  }, [q, state]);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-xl lg:px-6">
      {/* Mobile drawer */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation">
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 border-sidebar-border bg-sidebar p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <AppSidebar />
        </SheetContent>
      </Sheet>

      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleCollapse}
        className="hidden lg:inline-flex"
        aria-label="Collapse sidebar"
      >
        <ChevronLeft className={cn("size-5 transition-transform", collapsed && "rotate-180")} />
      </Button>

      <Popover open={open && results.length > 0} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <div className="relative min-w-0 flex-1 max-w-lg">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(true);
              }}
              placeholder="Search customers, vehicles, bookings…"
              className="h-10 rounded-xl border-border bg-muted/60 pl-9"
            />
          </div>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[min(28rem,90vw)] p-2">
          <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            {results.length} result{results.length === 1 ? "" : "s"}
          </p>
          {results.map((r, i) => (
            <button
              key={`${r.to}-${i}`}
              onClick={() => {
                setOpen(false);
                setQ("");
                navigate({ to: r.to });
              }}
              className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-muted"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <r.icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{r.label}</span>
                <span className="block truncate text-xs text-muted-foreground">{r.sub}</span>
              </span>
            </button>
          ))}
        </PopoverContent>
      </Popover>

      <div className="ml-auto flex shrink-0 items-center gap-1">
        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
              <Bell className="size-5" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-background" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((n) => (
              <DropdownMenuItem key={n.id} className="items-start gap-3 py-2.5">
                <span className={cn("mt-0.5 size-2 shrink-0 rounded-full", TONE_CLASS[n.tone])}>
                  <span className="block size-2 rounded-full bg-current" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm leading-snug">{n.title}</span>
                  <span className="block text-xs text-muted-foreground">{n.time}</span>
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 flex items-center gap-2 rounded-full border border-border p-1 pr-3 transition-colors hover:bg-muted">
              <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                AK
              </span>
              <span className="hidden text-sm font-medium sm:block">Admin</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel>
              <p className="text-sm font-semibold">Arun Kapoor</p>
              <p className="text-xs font-normal text-muted-foreground">admin@autoserve.io</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="size-4" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="size-4" /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate({ to: "/" })}>
              <LogOut className="size-4" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
