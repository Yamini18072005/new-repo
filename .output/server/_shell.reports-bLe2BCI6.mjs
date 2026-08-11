import { i as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { A as CircleDollarSign, h as Receipt, n as Wrench } from "./_libs/lucide-react.mjs";
import { d as revenueYearly, f as useAppState, i as money, l as revenueMonthly, u as revenueWeekly } from "./_ssr/store-B6e4H1Ob.mjs";
import { n as PageHeader, r as SectionCard, t as KpiCard } from "./_ssr/page-primitives-Dljg5Q2Q.mjs";
import { i as TabsTrigger, r as TabsList, t as Tabs } from "./_ssr/tabs-CCJRliUM.mjs";
import { a as YAxis, c as Line, i as LineChart, l as CartesianGrid, m as Tooltip, o as XAxis, p as ResponsiveContainer, r as BarChart, s as Area, t as AreaChart, u as Bar } from "./_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_shell.reports-bLe2BCI6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RANGES = {
	Weekly: revenueWeekly,
	Monthly: revenueMonthly,
	Yearly: revenueYearly
};
function ChartTooltip({ active, payload, label }) {
	if (!active || !payload?.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border bg-popover px-3 py-2 shadow-[var(--shadow-lift)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold",
			children: label
		}), payload.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-muted-foreground",
			children: [
				p.name,
				":",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-foreground",
					children: p.name === "Revenue" ? money(p.value) : p.value
				})
			]
		}, p.name))]
	});
}
var axis = {
	tickLine: false,
	axisLine: false,
	tick: {
		fontSize: 12,
		fill: "var(--color-muted-foreground)"
	}
};
function ReportsPage() {
	const { bookings } = useAppState();
	const [range, setRange] = (0, import_react.useState)("Monthly");
	const data = RANGES[range];
	const totalRevenue = data.reduce((s, d) => s + d.revenue, 0);
	const totalServices = data.reduce((s, d) => s + d.services, 0);
	const avgTicket = totalServices ? Math.round(totalRevenue / totalServices) : 0;
	const byService = Object.entries(bookings.reduce((acc, b) => {
		acc[b.serviceType] = (acc[b.serviceType] ?? 0) + 1;
		return acc;
	}, {})).map(([name, count]) => ({
		name,
		count
	})).sort((a, b) => b.count - a.count).slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Reports",
			subtitle: "Performance of the service center across revenue, mix and volume.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
				value: range,
				onValueChange: (v) => setRange(v),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
					className: "h-10 rounded-xl",
					children: Object.keys(RANGES).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: r,
						className: "rounded-lg px-4",
						children: r
					}, r))
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Total Revenue",
					value: money(totalRevenue),
					delta: 14,
					icon: CircleDollarSign,
					hint: `${range.toLowerCase()} range`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Total Services",
					value: String(totalServices),
					delta: 9,
					icon: Wrench,
					hint: `${range.toLowerCase()} range`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Avg Ticket Size",
					value: money(avgTicket),
					delta: 4,
					icon: Receipt,
					hint: "per completed job"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Revenue over time",
			description: `${range} service revenue`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-[320px] p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
						data,
						margin: {
							left: -12,
							right: 8,
							top: 8
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "repRev",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "var(--color-chart-1)",
									stopOpacity: .45
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "var(--color-chart-1)",
									stopOpacity: .02
								})]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								strokeDasharray: "3 3",
								stroke: "var(--color-border)",
								vertical: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "label",
								...axis
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								...axis,
								tickFormatter: (v) => `${Math.round(v / 1e3)}k`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
								type: "monotone",
								dataKey: "revenue",
								name: "Revenue",
								stroke: "var(--color-chart-1)",
								strokeWidth: 2.5,
								fill: "url(#repRev)"
							})
						]
					})
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Top service types",
				description: "By number of bookings",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-[320px] p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: byService,
							layout: "vertical",
							margin: {
								left: 24,
								right: 16
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--color-border)",
									horizontal: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									type: "number",
									...axis
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									type: "category",
									dataKey: "name",
									width: 120,
									...axis
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "count",
									name: "Bookings",
									fill: "var(--color-chart-2)",
									radius: [
										0,
										8,
										8,
										0
									],
									barSize: 18
								})
							]
						})
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Bookings volume trend",
				description: `Jobs completed per ${range === "Weekly" ? "day" : range === "Yearly" ? "year" : "month"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-[320px] p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
							data,
							margin: {
								left: -12,
								right: 8,
								top: 8
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--color-border)",
									vertical: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "label",
									...axis
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { ...axis }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
									type: "monotone",
									dataKey: "services",
									name: "Services",
									stroke: "var(--color-chart-3)",
									strokeWidth: 2.5,
									dot: {
										r: 3,
										fill: "var(--color-chart-3)"
									},
									activeDot: { r: 5 }
								})
							]
						})
					})
				})
			})]
		})
	] });
}
//#endregion
export { ReportsPage as component };
