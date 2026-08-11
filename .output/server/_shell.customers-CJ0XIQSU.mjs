import { i as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/button-BkEeRci-.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { _ as Plus, m as Search, o as UserRound, u as Trash2, z as Car } from "./_libs/lucide-react.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, r as SheetDescription, t as Sheet } from "./_ssr/sheet-C1vjnj_d.mjs";
import { c as prettyDate, f as useAppState, i as money, r as actions } from "./_ssr/store-B6e4H1Ob.mjs";
import { i as TableCell, n as Table, o as TableHeader, r as TableBody, s as TableRow, t as StatusBadge } from "./_ssr/status-badge-vjStyrBb.mjs";
import { C as SortHead, E as useTableData, S as SkeletonRows, T as useFakeLoading, _ as Select, a as AlertDialogDescription, b as SelectTrigger, c as AlertDialogTitle, d as DialogDescription, f as DialogFooter, g as EmptyRow, h as DialogTrigger, i as AlertDialogContent, l as Dialog, m as DialogTitle, n as AlertDialogAction, o as AlertDialogFooter, p as DialogHeader, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as DialogContent, v as SelectContent, w as TablePager, x as SelectValue, y as SelectItem } from "./_ssr/select-CkZVOuvJ.mjs";
import { n as PageHeader } from "./_ssr/page-primitives-Dljg5Q2Q.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./_ssr/tabs-CCJRliUM.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_shell.customers-CJ0XIQSU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CustomersPage() {
	const state = useAppState();
	const loading = useFakeLoading();
	const [detailCustomer, setDetailCustomer] = (0, import_react.useState)(null);
	const [detailVehicle, setDetailVehicle] = (0, import_react.useState)(null);
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	const ct = useTableData(state.customers, (c) => `${c.name} ${c.phone} ${c.email}`);
	const vt = useTableData(state.vehicles, (v) => `${v.plate} ${v.make} ${v.model} ${v.fuel}`);
	const ownerOf = (id) => state.customers.find((c) => c.id === id)?.name ?? "Unassigned";
	const vehicleCount = (id) => state.vehicles.filter((v) => v.ownerId === id).length;
	function remove() {
		if (!confirm) return;
		if (confirm.kind === "customer") actions.deleteCustomer(confirm.id);
		else actions.deleteVehicle(confirm.id);
		toast.success(`${confirm.kind === "customer" ? "Customer" : "Vehicle"} deleted`);
		setConfirm(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Customers & Vehicles",
			subtitle: "One directory for every owner and every car that rolls into the bay."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "customers",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "h-11 rounded-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "customers",
						className: "gap-2 rounded-lg px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" }),
							" Customers",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1 rounded-full bg-muted px-2 text-xs",
								children: state.customers.length
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "vehicles",
						className: "gap-2 rounded-lg px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Car, { className: "size-4" }),
							" Vehicles",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1 rounded-full bg-muted px-2 text-xs",
								children: state.vehicles.length
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "customers",
					className: "mt-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "card-surface overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: ct.query,
										onChange: (e) => ct.setQuery(e.target.value),
										placeholder: "Search by name, phone or email…",
										className: "pl-9"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddCustomerDialog, {})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Name",
										sortBy: "name",
										state: ct
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Phone",
										state: ct,
										className: "hidden md:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Email",
										sortBy: "email",
										state: ct,
										className: "hidden lg:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Vehicles",
										state: ct
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Last Visit",
										sortBy: "lastVisit",
										state: ct,
										className: "hidden sm:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Status",
										sortBy: "status",
										state: ct
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "",
										state: ct,
										className: "w-10"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonRows, { cols: 7 }) : ct.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyRow, {
									colSpan: 7,
									message: "No customers match your search."
								}) : ct.rows.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									onClick: () => setDetailCustomer(c),
									className: "cursor-pointer transition-colors hover:bg-muted/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary",
												children: c.name.split(" ").map((n) => n[0]).join("")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "truncate font-medium",
													children: c.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-mono text-[11px] text-muted-foreground",
													children: c.id
												})]
											})]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "hidden text-muted-foreground md:table-cell",
											children: c.phone
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "hidden text-muted-foreground lg:table-cell",
											children: c.email
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "tabular-nums",
											children: vehicleCount(c.id)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "hidden text-muted-foreground sm:table-cell",
											children: prettyDate(c.lastVisit)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: c.status }) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											"aria-label": "Delete customer",
											onClick: (e) => {
												e.stopPropagation();
												setConfirm({
													kind: "customer",
													id: c.id
												});
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted-foreground" })
										}) })
									]
								}, c.id)) })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePager, {
								page: ct.page,
								pageCount: ct.pageCount,
								total: ct.total,
								setPage: ct.setPage
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "vehicles",
					className: "mt-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "card-surface overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: vt.query,
										onChange: (e) => vt.setQuery(e.target.value),
										placeholder: "Search by plate, make or model…",
										className: "pl-9"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddVehicleDialog, {})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Plate No",
										sortBy: "plate",
										state: vt
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Make / Model",
										sortBy: "make",
										state: vt
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Owner",
										sortBy: "ownerId",
										state: vt,
										className: "hidden md:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Fuel",
										sortBy: "fuel",
										state: vt,
										className: "hidden sm:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Odometer",
										sortBy: "odometer",
										state: vt,
										className: "hidden lg:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Last Service",
										sortBy: "lastService",
										state: vt
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "",
										state: vt,
										className: "w-10"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonRows, { cols: 7 }) : vt.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyRow, {
									colSpan: 7,
									message: "No vehicles match your search."
								}) : vt.rows.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									onClick: () => setDetailVehicle(v),
									className: "cursor-pointer transition-colors hover:bg-muted/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "font-mono text-xs font-semibold",
											children: v.plate
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-medium",
											children: [
												v.make,
												" ",
												v.model
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted-foreground",
											children: v.year
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "hidden text-muted-foreground md:table-cell",
											children: ownerOf(v.ownerId)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "hidden sm:table-cell",
											children: v.fuel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
											className: "hidden tabular-nums text-muted-foreground lg:table-cell",
											children: [v.odometer.toLocaleString(), " km"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "text-muted-foreground",
											children: prettyDate(v.lastService)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											"aria-label": "Delete vehicle",
											onClick: (e) => {
												e.stopPropagation();
												setConfirm({
													kind: "vehicle",
													id: v.id
												});
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted-foreground" })
										}) })
									]
								}, v.id)) })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePager, {
								page: vt.page,
								pageCount: vt.pageCount,
								total: vt.total,
								setPage: vt.setPage
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: !!detailCustomer,
			onOpenChange: (o) => !o && setDetailCustomer(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
				className: "w-full overflow-y-auto sm:max-w-md",
				children: detailCustomer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: detailCustomer.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, { children: [
					"Customer ",
					detailCustomer.id,
					" · joined ",
					prettyDate(detailCustomer.joined)
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 px-4 pb-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid grid-cols-2 gap-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Phone",
									value: detailCustomer.phone
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Status",
									value: detailCustomer.status
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Email",
									value: detailCustomer.email,
									wide: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Address",
									value: detailCustomer.address,
									wide: true
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: "Vehicles"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: state.vehicles.filter((v) => v.ownerId === detailCustomer.id).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-medium",
									children: [
										v.make,
										" ",
										v.model
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs text-muted-foreground",
									children: v.plate
								})]
							}, v.id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: "Service history"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: state.bookings.filter((b) => b.customerId === detailCustomer.id).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 rounded-xl border border-border p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-medium",
										children: b.serviceType
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: prettyDate(b.date)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: b.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs font-semibold tabular-nums",
										children: money(b.amount)
									})]
								})]
							}, b.id))
						})] })
					]
				})] })
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: !!detailVehicle,
			onOpenChange: (o) => !o && setDetailVehicle(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
				className: "w-full overflow-y-auto sm:max-w-md",
				children: detailVehicle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetTitle, { children: [
					detailVehicle.make,
					" ",
					detailVehicle.model
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, { children: [
					detailVehicle.plate,
					" · ",
					detailVehicle.year
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 px-4 pb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid grid-cols-2 gap-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Owner",
								value: ownerOf(detailVehicle.ownerId)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Fuel",
								value: detailVehicle.fuel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Odometer",
								value: `${detailVehicle.odometer.toLocaleString()} km`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Last service",
								value: prettyDate(detailVehicle.lastService)
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
						children: "Job history"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: state.bookings.filter((b) => b.vehicleId === detailVehicle.id).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 rounded-xl border border-border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium",
									children: b.serviceType
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										prettyDate(b.date),
										" · ",
										b.mechanic
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: b.status })]
						}, b.id))
					})] })]
				})] })
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: !!confirm,
			onOpenChange: (o) => !o && setConfirm(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Delete this record?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This removes the record from the workspace. This action cannot be undone." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: remove,
				children: "Delete"
			})] })] })
		})
	] });
}
function Field({ label, value, wide }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: wide ? "col-span-2" : void 0,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 capitalize",
			children: value
		})]
	});
}
function AddCustomerDialog() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		phone: "",
		email: "",
		address: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 3) next["name"] = "Enter the full name (3+ characters).";
		if (form.phone.trim().length < 7) next["phone"] = "Enter a valid phone number.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next["email"] = "Enter a valid email.";
		if (form.address.trim().length < 4) next["address"] = "Enter an address.";
		setErrors(next);
		if (Object.keys(next).length) return;
		actions.addCustomer(form);
		toast.success(`${form.name} added to customers`);
		setForm({
			name: "",
			phone: "",
			email: "",
			address: ""
		});
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add Customer"] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add customer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Create a new owner record for the workshop." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "space-y-4",
			noValidate: true,
			children: [[
				[
					"name",
					"Full name",
					"Jane Doe"
				],
				[
					"phone",
					"Phone",
					"+1 555 010 2020"
				],
				[
					"email",
					"Email",
					"jane@mail.com"
				],
				[
					"address",
					"Address",
					"24 Workshop Lane"
				]
			].map(([key, label, ph]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: key,
						children: label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: key,
						value: form[key],
						placeholder: ph,
						onChange: (e) => setForm({
							...form,
							[key]: e.target.value
						}),
						"aria-invalid": !!errors[key]
					}),
					errors[key] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-destructive",
						children: errors[key]
					})
				]
			}, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "outline",
				onClick: () => setOpen(false),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				children: "Save customer"
			})] })]
		})] })]
	});
}
function AddVehicleDialog() {
	const { customers } = useAppState();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)({
		plate: "",
		make: "",
		model: "",
		year: "2024",
		ownerId: "",
		fuel: "Petrol",
		odometer: "0"
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.plate.trim().length < 4) next["plate"] = "Enter the registration plate.";
		if (form.make.trim().length < 2) next["make"] = "Enter the make.";
		if (form.model.trim().length < 1) next["model"] = "Enter the model.";
		if (!form.ownerId) next["ownerId"] = "Select the owner.";
		setErrors(next);
		if (Object.keys(next).length) return;
		actions.addVehicle({
			plate: form.plate,
			make: form.make,
			model: form.model,
			year: Number(form.year) || 2024,
			ownerId: form.ownerId,
			fuel: form.fuel,
			odometer: Number(form.odometer) || 0
		});
		toast.success(`${form.plate} registered`);
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add Vehicle"] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add vehicle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Register a vehicle against an existing customer." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "space-y-4",
			noValidate: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "plate",
								children: "Plate no"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "plate",
								value: form.plate,
								placeholder: "KA 05 AB 1234",
								onChange: (e) => setForm({
									...form,
									plate: e.target.value
								}),
								"aria-invalid": !!errors["plate"]
							}),
							errors["plate"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-destructive",
								children: errors["plate"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "year",
							children: "Year"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "year",
							type: "number",
							value: form.year,
							onChange: (e) => setForm({
								...form,
								year: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "make",
								children: "Make"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "make",
								value: form.make,
								placeholder: "Toyota",
								onChange: (e) => setForm({
									...form,
									make: e.target.value
								}),
								"aria-invalid": !!errors["make"]
							}),
							errors["make"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-destructive",
								children: errors["make"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "model",
								children: "Model"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "model",
								value: form.model,
								placeholder: "Corolla",
								onChange: (e) => setForm({
									...form,
									model: e.target.value
								}),
								"aria-invalid": !!errors["model"]
							}),
							errors["model"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-destructive",
								children: errors["model"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Owner" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: form.ownerId,
								onValueChange: (v) => setForm({
									...form,
									ownerId: v
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									"aria-invalid": !!errors["ownerId"],
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select customer" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: customers.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: c.id,
									children: c.name
								}, c.id)) })]
							}),
							errors["ownerId"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-destructive",
								children: errors["ownerId"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Fuel type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.fuel,
							onValueChange: (v) => setForm({
								...form,
								fuel: v
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
								"Petrol",
								"Diesel",
								"Electric",
								"Hybrid"
							].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: f,
								children: f
							}, f)) })]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "outline",
				onClick: () => setOpen(false),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				children: "Save vehicle"
			})] })]
		})] })]
	});
}
//#endregion
export { CustomersPage as component };
