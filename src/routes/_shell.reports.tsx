import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CircleDollarSign, Receipt, Wrench } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KpiCard, PageHeader, SectionCard } from "@/components/page-primitives";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { revenueMonthly, revenueWeekly, revenueYearly } from "@/lib/mock-data";
import { money, useAppState } from "@/lib/store";

export const Route = createFileRoute("/_shell/reports")({
  head: () => ({
    meta: [
      { title: "Reports · AutoServe" },
      {
        name: "description",
        content:
          "Weekly, monthly and yearly reporting on service revenue, top service types and booking volume.",
      },
      { property: "og:title", content: "Reports · AutoServe" },
      {
        property: "og:description",
        content: "Revenue, service mix and booking volume analytics for the service center.",
      },
    ],
  }),
  component: ReportsPage,
});

const RANGES = { Weekly: revenueWeekly, Monthly: revenueMonthly, Yearly: revenueYearly };

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-popover px-3 py-2 shadow-[var(--shadow-lift)]">
      <p className="text-xs font-semibold">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} className="text-xs text-muted-foreground">
          {p.name}:{" "}
          <span className="font-semibold text-foreground">
            {p.name === "Revenue" ? money(p.value) : p.value}
          </span>
        </p>
      ))}
    </div>
  );
}

const axis = { tickLine: false, axisLine: false, tick: { fontSize: 12, fill: "var(--color-muted-foreground)" } };

function ReportsPage() {
  const { bookings } = useAppState();
  const [range, setRange] = useState<keyof typeof RANGES>("Monthly");
  const data = RANGES[range];

  const totalRevenue = data.reduce((s, d) => s + d.revenue, 0);
  const totalServices = data.reduce((s, d) => s + d.services, 0);
  const avgTicket = totalServices ? Math.round(totalRevenue / totalServices) : 0;

  // Top service types by booking count
  const byService = Object.entries(
    bookings.reduce<Record<string, number>>((acc, b) => {
      acc[b.serviceType] = (acc[b.serviceType] ?? 0) + 1;
      return acc;
    }, {}),
  )
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return (
    <>
      <PageHeader
        title="Reports"
        subtitle="Performance of the service center across revenue, mix and volume."
        action={
          <Tabs value={range} onValueChange={(v) => setRange(v as keyof typeof RANGES)}>
            <TabsList className="h-10 rounded-xl">
              {Object.keys(RANGES).map((r) => (
                <TabsTrigger key={r} value={r} className="rounded-lg px-4">
                  {r}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="Total Revenue"
          value={money(totalRevenue)}
          delta={14}
          icon={CircleDollarSign}
          hint={`${range.toLowerCase()} range`}
        />
        <KpiCard
          label="Total Services"
          value={String(totalServices)}
          delta={9}
          icon={Wrench}
          hint={`${range.toLowerCase()} range`}
        />
        <KpiCard
          label="Avg Ticket Size"
          value={money(avgTicket)}
          delta={4}
          icon={Receipt}
          hint="per completed job"
        />
      </div>

      <SectionCard title="Revenue over time" description={`${range} service revenue`}>
        <div className="h-[320px] p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ left: -12, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="repRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="label" {...axis} />
              <YAxis {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="var(--color-chart-1)"
                strokeWidth={2.5}
                fill="url(#repRev)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Top service types" description="By number of bookings">
          <div className="h-[320px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byService} layout="vertical" margin={{ left: 24, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                <XAxis type="number" {...axis} />
                <YAxis type="category" dataKey="name" width={120} {...axis} />
                <Tooltip content={<ChartTooltip />} />
                <Bar
                  dataKey="count"
                  name="Bookings"
                  fill="var(--color-chart-2)"
                  radius={[0, 8, 8, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Bookings volume trend" description={`Jobs completed per ${range === "Weekly" ? "day" : range === "Yearly" ? "year" : "month"}`}>
          <div className="h-[320px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ left: -12, right: 8, top: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="label" {...axis} />
                <YAxis {...axis} />
                <Tooltip content={<ChartTooltip />} />
                <Line
                  type="monotone"
                  dataKey="services"
                  name="Services"
                  stroke="var(--color-chart-3)"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "var(--color-chart-3)" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>
    </>
  );
}
