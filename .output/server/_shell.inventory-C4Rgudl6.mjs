import { i as __toESM } from "./_runtime.mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/button-BkEeRci-.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { _ as Plus, g as Printer, h as Receipt, m as Search, r as Wallet, u as Trash2, v as Package } from "./_libs/lucide-react.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, r as SheetDescription, t as Sheet } from "./_ssr/sheet-C1vjnj_d.mjs";
import { a as money2, c as prettyDate, f as useAppState, i as money, r as actions, s as partStatus } from "./_ssr/store-B6e4H1Ob.mjs";
import { i as TableCell, n as Table, o as TableHeader, r as TableBody, s as TableRow, t as StatusBadge } from "./_ssr/status-badge-vjStyrBb.mjs";
import { C as SortHead, E as useTableData, S as SkeletonRows, T as useFakeLoading, _ as Select, a as AlertDialogDescription, b as SelectTrigger, c as AlertDialogTitle, d as DialogDescription, f as DialogFooter, g as EmptyRow, h as DialogTrigger, i as AlertDialogContent, l as Dialog, m as DialogTitle, n as AlertDialogAction, o as AlertDialogFooter, p as DialogHeader, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog, u as DialogContent, v as SelectContent, w as TablePager, x as SelectValue, y as SelectItem } from "./_ssr/select-CkZVOuvJ.mjs";
import { n as PageHeader } from "./_ssr/page-primitives-Dljg5Q2Q.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./_ssr/tabs-CCJRliUM.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_shell.inventory-C4Rgudl6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function InventoryPage() {
	const state = useAppState();
	const loading = useFakeLoading();
	const [invoice, setInvoice] = (0, import_react.useState)(null);
	const [confirmPart, setConfirmPart] = (0, import_react.useState)(null);
	const pt = useTableData(state.parts, (p) => `${p.name} ${p.sku} ${p.category}`);
	const it = useTableData(state.invoices, (i) => `${i.id} ${i.customerId} ${i.payment}`);
	const nameOf = (id) => state.customers.find((c) => c.id === id)?.name ?? "—";
	const outstanding = state.invoices.filter((i) => i.payment !== "paid").reduce((s, i) => s + i.amount + i.tax, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Inventory & Billing",
			subtitle: "Keep the shelves stocked and the invoices settled."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "inventory",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "h-11 rounded-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "inventory",
						className: "gap-2 rounded-lg px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-4" }), " Inventory"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "billing",
						className: "gap-2 rounded-lg px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4" }), " Billing"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "inventory",
					className: "mt-5 space-y-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "card-surface overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: pt.query,
										onChange: (e) => pt.setQuery(e.target.value),
										placeholder: "Search parts, SKU or category…",
										className: "pl-9"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddPartDialog, {})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Part",
										sortBy: "name",
										state: pt
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "SKU",
										sortBy: "sku",
										state: pt,
										className: "hidden md:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Category",
										sortBy: "category",
										state: pt,
										className: "hidden lg:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Stock",
										sortBy: "stock",
										state: pt
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Price",
										sortBy: "price",
										state: pt,
										className: "text-right"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Status",
										state: pt
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "",
										state: pt,
										className: "w-10"
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonRows, { cols: 7 }) : pt.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyRow, {
									colSpan: 7,
									message: "No parts match your search."
								}) : pt.rows.map((p) => {
									const st = partStatus(p);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										className: cn("transition-colors hover:bg-muted/50", st === "low-stock" && "bg-warning/5", st === "out-of-stock" && "bg-destructive/5"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												className: "font-medium",
												children: p.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												className: "hidden font-mono text-xs text-muted-foreground md:table-cell",
												children: p.sku
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												className: "hidden text-muted-foreground lg:table-cell",
												children: p.category
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												className: "tabular-nums font-semibold",
												children: p.stock
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												className: "text-right tabular-nums",
												children: money2(p.price)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: st }) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												"aria-label": "Delete part",
												onClick: () => setConfirmPart(p.id),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted-foreground" })
											}) })
										]
									}, p.id);
								}) })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePager, {
								page: pt.page,
								pageCount: pt.pageCount,
								total: pt.total,
								setPage: pt.setPage
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "billing",
					className: "mt-5 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "card-surface flex flex-wrap items-center gap-6 p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wider text-muted-foreground",
								children: "Outstanding"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-bold",
								children: money(outstanding)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wider text-muted-foreground",
								children: "Invoices"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-bold",
								children: state.invoices.length
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wider text-muted-foreground",
								children: "Overdue"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-bold text-destructive",
								children: state.invoices.filter((i) => i.payment === "overdue").length
							})] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "card-surface overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-b border-border p-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: it.query,
										onChange: (e) => it.setQuery(e.target.value),
										placeholder: "Search invoices…",
										className: "pl-9"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Invoice #",
										sortBy: "id",
										state: it
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Customer",
										state: it
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Issued",
										sortBy: "issued",
										state: it,
										className: "hidden sm:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Due",
										sortBy: "due",
										state: it,
										className: "hidden lg:table-cell"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Amount",
										sortBy: "amount",
										state: it,
										className: "text-right"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
										label: "Payment",
										sortBy: "payment",
										state: it
									})
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonRows, { cols: 6 }) : it.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyRow, {
									colSpan: 6,
									message: "No invoices match your search."
								}) : it.rows.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
									onClick: () => setInvoice(i),
									className: "cursor-pointer transition-colors hover:bg-muted/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "font-mono text-xs font-semibold",
											children: i.id
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "font-medium",
											children: nameOf(i.customerId)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "hidden text-muted-foreground sm:table-cell",
											children: prettyDate(i.issued)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "hidden text-muted-foreground lg:table-cell",
											children: prettyDate(i.due)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											className: "text-right font-semibold tabular-nums",
											children: money2(i.amount + i.tax)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: i.payment }) })
									]
								}, i.id)) })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TablePager, {
								page: it.page,
								pageCount: it.pageCount,
								total: it.total,
								setPage: it.setPage
							})
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: !!invoice,
			onOpenChange: (o) => !o && setInvoice(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
				className: "w-full overflow-y-auto sm:max-w-lg",
				children: invoice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetTitle, { children: ["Invoice ", invoice.id] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, { children: [
					"Issued ",
					prettyDate(invoice.issued),
					" · due ",
					prettyDate(invoice.due)
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5 px-4 pb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-bold",
									children: "AutoServe"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "24 Workshop Lane · Bengaluru 560001"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: invoice.payment })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 grid grid-cols-2 gap-4 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs uppercase tracking-wider text-muted-foreground",
									children: "Billed to"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-medium",
									children: nameOf(invoice.customerId)
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs uppercase tracking-wider text-muted-foreground",
										children: "Booking"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-mono text-xs",
										children: invoice.bookingId
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 space-y-2 border-t border-border pt-4 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Service charges",
										value: money2(invoice.amount)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Tax (18% GST)",
										value: money2(invoice.tax)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between border-t border-border pt-3 text-base font-bold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: money2(invoice.amount + invoice.tax)
										})]
									}),
									invoice.method && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "pt-1 text-xs text-muted-foreground",
										children: ["Paid via ", invoice.method]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => window.print(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4" }), " Print invoice"]
						}), invoice.payment !== "paid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordPaymentDialog, {
							invoice,
							onDone: (method) => setInvoice({
								...invoice,
								payment: "paid",
								method
							})
						})]
					})]
				})] })
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: !!confirmPart,
			onOpenChange: (o) => !o && setConfirmPart(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Remove this part?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "It will no longer be available when creating jobs. This cannot be undone." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: () => {
					if (confirmPart) actions.deletePart(confirmPart);
					toast.success("Part removed from inventory");
					setConfirmPart(null);
				},
				children: "Remove"
			})] })] })
		})
	] });
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums text-foreground",
			children: value
		})]
	});
}
function AddPartDialog() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		sku: "",
		category: "",
		stock: "",
		reorderLevel: "5",
		price: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 3) next["name"] = "Enter the part name.";
		if (form.sku.trim().length < 3) next["sku"] = "Enter a SKU code.";
		if (form.category.trim().length < 2) next["category"] = "Enter a category.";
		if (Number(form.price) <= 0) next["price"] = "Enter a price above zero.";
		if (form.stock === "" || Number(form.stock) < 0) next["stock"] = "Enter the stock quantity.";
		setErrors(next);
		if (Object.keys(next).length) return;
		actions.addPart({
			name: form.name,
			sku: form.sku.toUpperCase(),
			category: form.category,
			stock: Number(form.stock),
			reorderLevel: Number(form.reorderLevel) || 5,
			price: Number(form.price)
		});
		toast.success(`${form.name} added to inventory`);
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add Part"] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add part" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Add a spare part to the workshop inventory." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "space-y-4",
			noValidate: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					[
						"name",
						"Part name",
						"Brake Pad Set",
						"text"
					],
					[
						"sku",
						"SKU",
						"BRK-CER-02",
						"text"
					],
					[
						"category",
						"Category",
						"Braking",
						"text"
					],
					[
						"price",
						"Unit price (USD)",
						"89",
						"number"
					],
					[
						"stock",
						"Stock qty",
						"20",
						"number"
					],
					[
						"reorderLevel",
						"Reorder level",
						"5",
						"number"
					]
				].map(([key, label, ph, type]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: key,
							children: label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: key,
							type,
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
				}, key))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "outline",
				onClick: () => setOpen(false),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				children: "Save part"
			})] })]
		})] })]
	});
}
function RecordPaymentDialog({ invoice, onDone }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [method, setMethod] = (0, import_react.useState)("Card");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4" }), " Record Payment"] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Record payment" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				"Settle ",
				invoice.id,
				" for ",
				money2(invoice.amount + invoice.tax),
				"."
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Payment method" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: method,
					onValueChange: setMethod,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
						"Card",
						"Cash",
						"UPI",
						"Bank Transfer"
					].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: m,
						children: m
					}, m)) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => setOpen(false),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => {
					actions.recordPayment(invoice.id, method);
					onDone(method);
					toast.success(`Payment recorded for ${invoice.id}`, { description: `via ${method}` });
					setOpen(false);
				},
				children: "Mark as paid"
			})] })
		] })]
	});
}
//#endregion
export { InventoryPage as component };
