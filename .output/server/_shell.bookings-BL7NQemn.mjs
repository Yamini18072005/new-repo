import { i as __toESM } from "./_runtime.mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/button-BkEeRci-.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { B as CalendarPlus, D as Clock, j as CircleCheck, k as Circle, m as Search, u as Trash2 } from "./_libs/lucide-react.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, r as SheetDescription, t as Sheet } from "./_ssr/sheet-C1vjnj_d.mjs";
import { c as prettyDate, f as useAppState, i as money, n as SERVICE_TYPES, r as actions, t as MECHANICS } from "./_ssr/store-B6e4H1Ob.mjs";
import { i as TableCell, n as Table, o as TableHeader, r as TableBody, s as TableRow, t as StatusBadge } from "./_ssr/status-badge-vjStyrBb.mjs";
import { C as SortHead, E as useTableData, S as SkeletonRows, T as useFakeLoading, _ as Select, a as AlertDialogDescription, b as SelectTrigger, c as AlertDialogTitle, d as DialogDescription, f as DialogFooter, g as EmptyRow, h as DialogTrigger, i as AlertDialogContent, l as Dialog, m as DialogTitle, n as AlertDialogAction, o as AlertDialogFooter, p as DialogHeader, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as DialogContent, v as SelectContent, w as TablePager, x as SelectValue, y as SelectItem } from "./_ssr/select-CkZVOuvJ.mjs";
import { n as PageHeader } from "./_ssr/page-primitives-Dljg5Q2Q.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { i as TabsTrigger, r as TabsList, t as Tabs } from "./_ssr/tabs-CCJRliUM.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_shell.bookings-BL7NQemn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var FILTERS = [
	"all",
	"pending",
	"in-progress",
	"completed",
	"cancelled"
];
var TIMELINE = [
	"Booked",
	"Vehicle received",
	"Work in progress",
	"Quality check",
	"Handover"
];
function BookingsPage() {
	const state = useAppState();
	const loading = useFakeLoading();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [detail, setDetail] = (0, import_react.useState)(null);
	const [confirmId, setConfirmId] = (0, import_react.useState)(null);
	const rows = filter === "all" ? state.bookings : state.bookings.filter((b) => b.status === filter);
	const t = useTableData(rows, (b) => `${b.id} ${b.serviceType} ${b.mechanic}`);
	const nameOf = (id) => state.customers.find((c) => c.id === id)?.name ?? "—";
	const plateOf = (id) => state.vehicles.find((v) => v.id === id)?.plate ?? "—";
	const count = (s) => s === "all" ? state.bookings.length : state.bookings.filter((b) => b.status === s).length;
	const stageIndex = (b) => b.status === "completed" ? 4 : b.status === "in-progress" ? 2 : b.status === "cancelled" ? 1 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Service Bookings",
			subtitle: "Every job in the bay, from booked to handed over.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewBookingDialog, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "card-surface overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
						value: filter,
						onValueChange: (v) => setFilter(v),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
							className: "h-10 rounded-xl",
							children: FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: f,
								className: "rounded-lg text-xs capitalize sm:text-sm",
								children: [f.replace("-", " "), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1.5 rounded-full bg-muted px-1.5 text-[10px]",
									children: count(f)
								})]
							}, f))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative lg:w-72",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: t.query,
							onChange: (e) => t.setQuery(e.target.value),
							placeholder: "Search bookings…",
							className: "pl-9"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Booking",
							sortBy: "id",
							state: t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Customer",
							state: t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Vehicle",
							state: t,
							className: "hidden md:table-cell"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Service",
							sortBy: "serviceType",
							state: t,
							className: "hidden sm:table-cell"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Date",
							sortBy: "date",
							state: t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Mechanic",
							sortBy: "mechanic",
							state: t,
							className: "hidden lg:table-cell"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Status",
							sortBy: "status",
							state: t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Amount",
							sortBy: "amount",
							state: t,
							className: "text-right"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "",
							state: t,
							className: "w-10"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonRows, { cols: 9 }) : t.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyRow, {
						colSpan: 9,
						message: "No bookings in this view yet."
					}) : t.rows.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						onClick: () => setDetail(b),
						className: "cursor-pointer transition-colors hover:bg-muted/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "font-mono text-xs font-semibold",
								children: b.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "font-medium",
								children: nameOf(b.customerId)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "hidden font-mono text-xs md:table-cell",
								children: plateOf(b.vehicleId)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "hidden text-muted-foreground sm:table-cell",
								children: b.serviceType
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-muted-foreground",
								children: prettyDate(b.date)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "hidden lg:table-cell",
								children: b.mechanic
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: b.status }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-right font-semibold tabular-nums",
								children: money(b.amount)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": "Delete booking",
								onClick: (e) => {
									e.stopPropagation();
									setConfirmId(b.id);
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted-foreground" })
							}) })
						]
					}, b.id)) })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePager, {
					page: t.page,
					pageCount: t.pageCount,
					total: t.total,
					setPage: t.setPage
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: !!detail,
			onOpenChange: (o) => !o && setDetail(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
				className: "w-full overflow-y-auto sm:max-w-md",
				children: detail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: detail.serviceType }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, { children: [
					detail.id,
					" · ",
					prettyDate(detail.date)
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 px-4 pb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between rounded-xl border border-border p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wider text-muted-foreground",
								children: "Total"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-bold",
								children: money(detail.amount)
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: detail.status })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid grid-cols-2 gap-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs uppercase tracking-wider text-muted-foreground",
									children: "Customer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1",
									children: nameOf(detail.customerId)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs uppercase tracking-wider text-muted-foreground",
									children: "Vehicle"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 font-mono text-xs",
									children: plateOf(detail.vehicleId)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs uppercase tracking-wider text-muted-foreground",
									children: "Mechanic"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1",
									children: detail.mechanic
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs uppercase tracking-wider text-muted-foreground",
									children: "Bay"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1",
									children: "Bay 03"
								})] })
							]
						}),
						detail.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground",
							children: detail.notes
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: "Progress"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "space-y-0",
							children: TIMELINE.map((step, i) => {
								const done = i <= stageIndex(detail);
								const current = i === stageIndex(detail);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-center",
										children: [done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: cn("size-5", current ? "text-info" : "text-success") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-5 text-muted-foreground/40" }), i < TIMELINE.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("my-1 w-px flex-1", done ? "bg-success/40" : "bg-border") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pb-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: cn("text-sm font-medium", !done && "text-muted-foreground"),
											children: step
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: done ? prettyDate(detail.date) : "Awaiting"
										})]
									})]
								}, step);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Update status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: detail.status,
								onValueChange: (v) => {
									actions.updateBookingStatus(detail.id, v);
									setDetail({
										...detail,
										status: v
									});
									toast.success(`${detail.id} marked ${v.replace("-", " ")}`);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
									"pending",
									"in-progress",
									"completed",
									"cancelled"
								].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: s,
									className: "capitalize",
									children: s.replace("-", " ")
								}, s)) })]
							})]
						})
					]
				})] })
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: !!confirmId,
			onOpenChange: (o) => !o && setConfirmId(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Cancel and delete this booking?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "The job will be removed from the schedule. This cannot be undone." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Keep booking" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: () => {
					if (confirmId) actions.deleteBooking(confirmId);
					toast.success("Booking deleted");
					setConfirmId(null);
				},
				children: "Delete"
			})] })] })
		})
	] });
}
function NewBookingDialog() {
	const { customers, vehicles } = useAppState();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)({
		customerId: "",
		vehicleId: "",
		serviceType: "",
		date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		mechanic: "",
		amount: "",
		notes: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const ownerVehicles = vehicles.filter((v) => !form.customerId || v.ownerId === form.customerId);
	function submit(e) {
		e.preventDefault();
		const next = {};
		if (!form.customerId) next["customerId"] = "Select a customer.";
		if (!form.vehicleId) next["vehicleId"] = "Select a vehicle.";
		if (!form.serviceType) next["serviceType"] = "Select a service type.";
		if (!form.mechanic) next["mechanic"] = "Assign a mechanic.";
		if (!form.date) next["date"] = "Pick a service date.";
		setErrors(next);
		if (Object.keys(next).length) return;
		const id = actions.addBooking({
			customerId: form.customerId,
			vehicleId: form.vehicleId,
			serviceType: form.serviceType,
			date: form.date,
			mechanic: form.mechanic,
			amount: Number(form.amount) || 0,
			notes: form.notes
		});
		toast.success(`Booking ${id} created`, { description: `${form.serviceType} · ${form.mechanic}` });
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { className: "size-4" }), " New Booking"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "New service booking" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Schedule a job and assign it to a mechanic." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "space-y-4",
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Customer" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: form.customerId,
										onValueChange: (v) => setForm({
											...form,
											customerId: v,
											vehicleId: ""
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											"aria-invalid": !!errors["customerId"],
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select customer" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: customers.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: c.id,
											children: c.name
										}, c.id)) })]
									}),
									errors["customerId"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-destructive",
										children: errors["customerId"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Vehicle" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: form.vehicleId,
										onValueChange: (v) => setForm({
											...form,
											vehicleId: v
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											"aria-invalid": !!errors["vehicleId"],
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select vehicle" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: ownerVehicles.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
											value: v.id,
											children: [
												v.plate,
												" — ",
												v.make,
												" ",
												v.model
											]
										}, v.id)) })]
									}),
									errors["vehicleId"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-destructive",
										children: errors["vehicleId"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Service type" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: form.serviceType,
										onValueChange: (v) => setForm({
											...form,
											serviceType: v
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											"aria-invalid": !!errors["serviceType"],
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select service" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SERVICE_TYPES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: s,
											children: s
										}, s)) })]
									}),
									errors["serviceType"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-destructive",
										children: errors["serviceType"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Mechanic" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: form.mechanic,
										onValueChange: (v) => setForm({
											...form,
											mechanic: v
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											"aria-invalid": !!errors["mechanic"],
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Assign mechanic" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: MECHANICS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: m,
											children: m
										}, m)) })]
									}),
									errors["mechanic"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-destructive",
										children: errors["mechanic"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: "date",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "mr-1 inline size-3.5" }), " Service date"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "date",
										type: "date",
										value: form.date,
										onChange: (e) => setForm({
											...form,
											date: e.target.value
										}),
										"aria-invalid": !!errors["date"]
									}),
									errors["date"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-destructive",
										children: errors["date"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "amount",
									children: "Estimate (USD)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "amount",
									type: "number",
									value: form.amount,
									placeholder: "250",
									onChange: (e) => setForm({
										...form,
										amount: e.target.value
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "notes",
							children: "Notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "notes",
							value: form.notes,
							placeholder: "Customer complaint, requested parts…",
							onChange: (e) => setForm({
								...form,
								notes: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => setOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Create booking"
					})] })
				]
			})]
		})]
	});
}
//#endregion
export { BookingsPage as component };
