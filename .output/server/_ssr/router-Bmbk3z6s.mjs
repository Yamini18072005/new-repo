import { i as __toESM, r as __exportAll } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { _ as createRootRouteWithContext, b as useRouter, g as createFileRoute, h as lazyRouteComponent, l as Scripts, m as Outlet, p as createRouter, u as HeadContent, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Bmbk3z6s.js
var router_Bmbk3z6s_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var styles_default = "/assets/styles-Cfaw0kXa.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$7 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "AutoServe · Smart Vehicle Service Management" },
			{
				name: "description",
				content: "Admin dashboard for vehicle service centers: customers, vehicles, bookings, inventory and billing."
			},
			{
				property: "og:title",
				content: "AutoServe · Smart Vehicle Service Management"
			},
			{
				property: "og:description",
				content: "Manage customers, service bookings, parts inventory and invoices in one workspace."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$7.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-right"
		})]
	});
}
var $$splitComponentImporter$6 = () => import("./routes-BdmgzpY7.mjs");
var Route$6 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Sign in · AutoServe Vehicle Service Management" },
		{
			name: "description",
			content: "Sign in to AutoServe — the smart vehicle service management dashboard for customers, bookings, inventory and billing."
		},
		{
			property: "og:title",
			content: "Sign in · AutoServe Vehicle Service Management"
		},
		{
			property: "og:description",
			content: "Admin dashboard for vehicle service centers: bookings, inventory, billing."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("../_shell-Bhfd6OYt.mjs");
/** Pathless layout: dark sidebar + top bar around every dashboard page. */
var Route$5 = createFileRoute("/_shell")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("../_shell.bookings-BL7NQemn.mjs");
var Route$4 = createFileRoute("/_shell/bookings")({
	head: () => ({ meta: [
		{ title: "Service Bookings · AutoServe" },
		{
			name: "description",
			content: "Create and track service bookings from intake to handover with mechanic assignment and status timelines."
		},
		{
			property: "og:title",
			content: "Service Bookings · AutoServe"
		},
		{
			property: "og:description",
			content: "Filter bookings by status, assign mechanics and follow each job's progress."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("../_shell.customers-CJ0XIQSU.mjs");
var Route$3 = createFileRoute("/_shell/customers")({
	head: () => ({ meta: [
		{ title: "Customers & Vehicles · AutoServe" },
		{
			name: "description",
			content: "Manage customer records and their registered vehicles, with service history and quick add forms."
		},
		{
			property: "og:title",
			content: "Customers & Vehicles · AutoServe"
		},
		{
			property: "og:description",
			content: "Searchable customer and vehicle directory with full service history."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("../_shell.dashboard-DM8n6h2a.mjs");
var Route$2 = createFileRoute("/_shell/dashboard")({
	head: () => ({ meta: [
		{ title: "Dashboard · AutoServe Service Management" },
		{
			name: "description",
			content: "Live overview of customers, vehicles, active bookings, monthly revenue and low stock parts."
		},
		{
			property: "og:title",
			content: "Dashboard · AutoServe Service Management"
		},
		{
			property: "og:description",
			content: "KPIs, revenue trend, bookings by status and recent service activity."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("../_shell.inventory-C4Rgudl6.mjs");
var Route$1 = createFileRoute("/_shell/inventory")({
	head: () => ({ meta: [
		{ title: "Inventory & Billing · AutoServe" },
		{
			name: "description",
			content: "Track spare parts stock levels and issue, print and settle customer invoices in one place."
		},
		{
			property: "og:title",
			content: "Inventory & Billing · AutoServe"
		},
		{
			property: "og:description",
			content: "Parts stock with low-stock alerts plus printable invoices and payment recording."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_shell.reports-bLe2BCI6.mjs");
var Route = createFileRoute("/_shell/reports")({
	head: () => ({ meta: [
		{ title: "Reports · AutoServe" },
		{
			name: "description",
			content: "Weekly, monthly and yearly reporting on service revenue, top service types and booking volume."
		},
		{
			property: "og:title",
			content: "Reports · AutoServe"
		},
		{
			property: "og:description",
			content: "Revenue, service mix and booking volume analytics for the service center."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$7
});
var ShellRoute = Route$5.update({
	id: "/_shell",
	getParentRoute: () => Route$7
});
var ShellRouteChildren = {
	ShellBookingsRoute: Route$4.update({
		id: "/bookings",
		path: "/bookings",
		getParentRoute: () => ShellRoute
	}),
	ShellCustomersRoute: Route$3.update({
		id: "/customers",
		path: "/customers",
		getParentRoute: () => ShellRoute
	}),
	ShellDashboardRoute: Route$2.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => ShellRoute
	}),
	ShellInventoryRoute: Route$1.update({
		id: "/inventory",
		path: "/inventory",
		getParentRoute: () => ShellRoute
	}),
	ShellReportsRoute: Route.update({
		id: "/reports",
		path: "/reports",
		getParentRoute: () => ShellRoute
	})
};
var rootRouteChildren = {
	IndexRoute,
	ShellRoute: ShellRoute._addFileChildren(ShellRouteChildren)
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter, router_Bmbk3z6s_exports as t };
