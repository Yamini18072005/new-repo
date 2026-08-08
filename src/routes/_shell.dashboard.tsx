import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Car,
  CircleDollarSign,
  ClipboardList,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KpiCard, PageHeader, SectionCard } from "@/components/page-primitives";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { revenueMonthly } from "@/lib/mock-data";
import { money, partStatus, prettyDate, useAppState } from "@/lib/store";

export const Route = createFileRoute("/_shell/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · AutoServe Service Management" },
      {
        name: "description",
        content:
          "Live overview of customers, vehicles, active bookings, monthly revenue and low stock parts.",
      },
      { property: "og:title", content: "Dashboard · AutoServe Service Management" },
      {
        property: "og:description",
        content: "KPIs, revenue trend, bookings by status and recent service activity.",
      },
    ],
  }),
  component: DashboardPage,
});

const STATUS_COLORS: Record<string, string> = {
  completed: "var(--color-success)",
  pending: "var(--color-warning)",
  "in-progress": "var(--color-info)",
  cancelled: "var(--color-destructive)",
};

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-popover px-3 py-2 shadow-[var(--shadow-lift)]">
      <p className="text-xs font-semibold">{label ?? payload[0].name}</p>
      {payload.map((p: any) => (
        <p key={p.name} className="text-xs text-muted-foreground">
          {p.name}:{" "}
          <span className="font-semibold text-foreground">
            {typeof p.value === "number" && p.value > 999 ? money(p.value) : p.value}
          </span>
        </p>
      ))}
    </div>
  );
}

function DashboardPage() {
  const { customers, vehicles, bookings, parts } = useAppState();

  const active = bookings.filter((b) => b.status === "pending" || b.status === "in-progress");
  const monthlyRevenue = revenueMonthly[revenueMonthly.length - 1]?.revenue ?? 0;
  const lowStock = parts.filter((p) => partStatus(p) !== "in-stock");

  const byStatus = (["completed", "in-progress", "pending", "cancelled"] as const).map((s) => ({
    name: s,
    value: bookings.filter((b) => b.status === s).length,
  }));

  const recent = [...bookings].slice(0, 6);
  const nameOf = (id: string) => customers.find((c) => c.id === id)?.name ?? "—";
  const plateOf = (id: string) => vehicles.find((v) => v.id === id)?.plate ?? "—";

  return (
    <>
      <PageHeader
        title="Good morning, Arun"
        subtitle="Here's what's happening in the workshop today."
        action={
          <Button asChild size="lg">
            <Link to="/bookings">
              <ClipboardList className="size-4" /> Manage bookings
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total Customers" value={String(customers.length)} delta={8} icon={Users} />
        <KpiCard label="Vehicles" value={String(vehicles.length)} delta={5} icon={Car} />
        <KpiCard
          label="Active Bookings"
          value={String(active.length)}
          delta={-3}
          icon={ClipboardList}
          hint="pending + in progress"
        />
        <KpiCard
          label="Monthly Revenue"
          value={money(monthlyRevenue)}
          delta={12}
          icon={CircleDollarSign}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <SectionCard title="Revenue trend" description="Last 12 months of service revenue">
          <div className="h-[300px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueMonthly} margin={{ left: -12, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="var(--color-chart-1)"
                  strokeWidth={2.5}
                  fill="url(#revFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Bookings by status" description="All time distribution">
          <div className="h-[300px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={byStatus}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={95}
                  paddingAngle={3}
                  stroke="var(--color-card)"
                  strokeWidth={3}
                >
                  {byStatus.map((s) => (
                    <Cell key={s.name} fill={STATUS_COLORS[s.name]} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-border px-5 py-4">
            {byStatus.map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-xs">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: STATUS_COLORS[s.name] }}
                />
                <span className="capitalize text-muted-foreground">{s.name.replace("-", " ")}</span>
                <span className="ml-auto font-semibold tabular-nums">{s.value}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <SectionCard
          title="Recent bookings"
          description="Latest 6 service jobs"
          action={
            <Button asChild variant="outline" size="sm">
              <Link to="/bookings">View all</Link>
            </Button>
          }
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden md:table-cell">Vehicle</TableHead>
                  <TableHead className="hidden sm:table-cell">Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.map((b) => (
                  <TableRow key={b.id} className="transition-colors hover:bg-muted/50">
                    <TableCell className="font-mono text-xs font-semibold">{b.id}</TableCell>
                    <TableCell className="font-medium">{nameOf(b.customerId)}</TableCell>
                    <TableCell className="hidden font-mono text-xs md:table-cell">
                      {plateOf(b.vehicleId)}
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">
                      {b.serviceType}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={b.status} />
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">
                      {money(b.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </SectionCard>

        <SectionCard
          title="Low stock alerts"
          description={`${lowStock.length} parts need attention`}
          action={
            <Button asChild variant="outline" size="sm">
              <Link to="/inventory">Reorder</Link>
            </Button>
          }
        >
          <ul className="divide-y divide-border">
            {lowStock.slice(0, 5).map((p) => (
              <li key={p.id} className="flex items-center gap-3 px-5 py-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-warning/15 text-warning">
                  <AlertTriangle className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.stock} left · reorder at {p.reorderLevel}
                  </p>
                </div>
                <StatusBadge status={partStatus(p)} />
              </li>
            ))}
          </ul>
          <div className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
            Last stock sync {prettyDate(new Date().toISOString())}
          </div>
        </SectionCard>
      </div>
    </>
  );
}
