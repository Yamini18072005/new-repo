globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon (1).ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-08-08T06:35:19.983Z",
		"size": 20373,
		"path": "../public/favicon (1).ico"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-08-08T06:35:28.931Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/button-DaUAwKTi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76b-81k/qI4OtxRBIM4c+VPCenlskuw\"",
		"mtime": "2026-08-08T09:17:23.151Z",
		"size": 1899,
		"path": "../public/assets/button-DaUAwKTi.js"
	},
	"/assets/car-lAeJjMq2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18c-bpeGw3vaJ3C1zLDzPtrevknLEWY\"",
		"mtime": "2026-08-08T09:17:23.155Z",
		"size": 396,
		"path": "../public/assets/car-lAeJjMq2.js"
	},
	"/assets/circle-DZHOkSuP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"77-jCX32kJAEJ/0/IaZUAfiC1z4/+0\"",
		"mtime": "2026-08-08T09:17:23.155Z",
		"size": 119,
		"path": "../public/assets/circle-DZHOkSuP.js"
	},
	"/assets/AreaChart-CmFDCVrg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ceb7-KlYuMSv9zy399jkDxVck4wIbreQ\"",
		"mtime": "2026-08-08T09:17:23.130Z",
		"size": 380599,
		"path": "../public/assets/AreaChart-CmFDCVrg.js"
	},
	"/assets/dist-ClLnXJmN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29a-D+h55iStiAM1mfC2g7XXsKfEZjA\"",
		"mtime": "2026-08-08T09:17:23.157Z",
		"size": 666,
		"path": "../public/assets/dist-ClLnXJmN.js"
	},
	"/assets/dist-CnafbJht.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4919-nLsVQ0mYM87NLcdmaUXnD1dLl/Q\"",
		"mtime": "2026-08-08T09:17:23.157Z",
		"size": 18713,
		"path": "../public/assets/dist-CnafbJht.js"
	},
	"/assets/gauge-58WZGnwO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-cHd6Vk6FEzqJmGqLfhfY+C9QZK4\"",
		"mtime": "2026-08-08T09:17:23.157Z",
		"size": 165,
		"path": "../public/assets/gauge-58WZGnwO.js"
	},
	"/assets/input-JQT6Z42A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26d-B6aKO6ynK9/DRxYvQhZaXYRZS08\"",
		"mtime": "2026-08-08T09:17:23.161Z",
		"size": 621,
		"path": "../public/assets/input-JQT6Z42A.js"
	},
	"/assets/label-D-teTby_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cf-ouZ76P2zaS8WSuzdD7CDNztgv9w\"",
		"mtime": "2026-08-08T09:17:23.161Z",
		"size": 719,
		"path": "../public/assets/label-D-teTby_.js"
	},
	"/assets/jsx-runtime-DbPMZkE_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f0a-m939w6ksXXROSYSeT9LZlPQdNHM\"",
		"mtime": "2026-08-08T09:17:23.161Z",
		"size": 12042,
		"path": "../public/assets/jsx-runtime-DbPMZkE_.js"
	},
	"/assets/plus-BmUhFTiw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e-bBBMSc40ukUc+CCcdsWNuDtlDh0\"",
		"mtime": "2026-08-08T09:17:23.169Z",
		"size": 142,
		"path": "../public/assets/plus-BmUhFTiw.js"
	},
	"/assets/receipt-DrrjiAir.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119-BAqwORxDgwnZpdpSqTdsPFqLKxQ\"",
		"mtime": "2026-08-08T09:17:23.169Z",
		"size": 281,
		"path": "../public/assets/receipt-DrrjiAir.js"
	},
	"/assets/page-primitives-BrvmyId0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4d-G8pnCzPRw3xY5D8NbzW+n5UE1Cc\"",
		"mtime": "2026-08-08T09:17:23.161Z",
		"size": 2637,
		"path": "../public/assets/page-primitives-BrvmyId0.js"
	},
	"/assets/index-DYSLu9Z9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5992c-hZmd7jbFzCHoYpgL8FcJd+q8mTM\"",
		"mtime": "2026-08-08T09:17:23.127Z",
		"size": 366892,
		"path": "../public/assets/index-DYSLu9Z9.js"
	},
	"/assets/routes-DZxgkBMx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16dd-QxMHvivfW0YylLJPiS3iiHcMM5U\"",
		"mtime": "2026-08-08T09:17:23.169Z",
		"size": 5853,
		"path": "../public/assets/routes-DZxgkBMx.js"
	},
	"/assets/select-CEgt_wvL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7973-dnhtUat5fZvnn9bT7bKidg/Jm9k\"",
		"mtime": "2026-08-08T09:17:23.169Z",
		"size": 31091,
		"path": "../public/assets/select-CEgt_wvL.js"
	},
	"/assets/sheet-C9QaZHJn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d980-k/12VrjyWJ+GZ5OaTsrwOk2KaAo\"",
		"mtime": "2026-08-08T09:17:23.169Z",
		"size": 55680,
		"path": "../public/assets/sheet-C9QaZHJn.js"
	},
	"/assets/package-DpIqtY1c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169-+Gne1j7TwCNzl7jPFmOKXmeLU5c\"",
		"mtime": "2026-08-08T09:17:23.161Z",
		"size": 361,
		"path": "../public/assets/package-DpIqtY1c.js"
	},
	"/assets/status-badge-BYLoq1wH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae1-WMtHTEmqT1ZdkEqParMeOxjhYYM\"",
		"mtime": "2026-08-08T09:17:23.179Z",
		"size": 2785,
		"path": "../public/assets/status-badge-BYLoq1wH.js"
	},
	"/assets/store-tWdPSffS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"314b-7XXgKtCPdvSvLbJQo1el4YOrGkg\"",
		"mtime": "2026-08-08T09:17:23.179Z",
		"size": 12619,
		"path": "../public/assets/store-tWdPSffS.js"
	},
	"/assets/user-round-Bb833PSC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab-ZNNDLVDIVfdeRh/NS/4QRYvJJCA\"",
		"mtime": "2026-08-08T09:17:23.179Z",
		"size": 171,
		"path": "../public/assets/user-round-Bb833PSC.js"
	},
	"/assets/styles-Cfaw0kXa.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1572d-I/qN3LGtm7VINM91s3vduOuIZRk\"",
		"mtime": "2026-08-08T09:17:23.188Z",
		"size": 87853,
		"path": "../public/assets/styles-Cfaw0kXa.css"
	},
	"/assets/tabs-B6oDa0gv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc0-aRPeK//xVxQrXSSHagbY0B1Zgik\"",
		"mtime": "2026-08-08T09:17:23.179Z",
		"size": 3520,
		"path": "../public/assets/tabs-B6oDa0gv.js"
	},
	"/assets/users-CS3jfahk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"127-8GEWq2F2vc0HUY164YKx4sJsdvY\"",
		"mtime": "2026-08-08T09:17:23.179Z",
		"size": 295,
		"path": "../public/assets/users-CS3jfahk.js"
	},
	"/assets/utils-8wEdpVs2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7a64-DK5arKiqlZvMv6tA0Hhap7OZ6iY\"",
		"mtime": "2026-08-08T09:17:23.186Z",
		"size": 31332,
		"path": "../public/assets/utils-8wEdpVs2.js"
	},
	"/assets/_shell-RDO7u_Kf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f94-si8qpU2S7ui0xevCgD+JjLkv1WA\"",
		"mtime": "2026-08-08T09:17:23.133Z",
		"size": 36756,
		"path": "../public/assets/_shell-RDO7u_Kf.js"
	},
	"/assets/wrench-bnKVHevp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"124-NvCQP+2FIPDRf1WU8JWLLSVTmnU\"",
		"mtime": "2026-08-08T09:17:23.188Z",
		"size": 292,
		"path": "../public/assets/wrench-bnKVHevp.js"
	},
	"/assets/_shell.customers-eHVK492Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d6c-BuRaotDFgCjj674QKf4GGmPGx4g\"",
		"mtime": "2026-08-08T09:17:23.138Z",
		"size": 15724,
		"path": "../public/assets/_shell.customers-eHVK492Y.js"
	},
	"/assets/_shell.bookings-EQEPt92J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3268-jySQKCKannKy5K5TVWBZvC1jEY0\"",
		"mtime": "2026-08-08T09:17:23.136Z",
		"size": 12904,
		"path": "../public/assets/_shell.bookings-EQEPt92J.js"
	},
	"/assets/_shell.dashboard-DW-_HCx_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8066-pVK48dlb3oEbbMK9fFfPBEdWrzI\"",
		"mtime": "2026-08-08T09:17:23.141Z",
		"size": 32870,
		"path": "../public/assets/_shell.dashboard-DW-_HCx_.js"
	},
	"/assets/_shell.inventory-DSp74hfO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31f1-keEkLBz4lLmCI0O+fLOdbTMkfcs\"",
		"mtime": "2026-08-08T09:17:23.146Z",
		"size": 12785,
		"path": "../public/assets/_shell.inventory-DSp74hfO.js"
	},
	"/assets/_shell.reports-BUo9_GZc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c0e-aOHWLhvh/FqMuNY+DT9TFu0luMg\"",
		"mtime": "2026-08-08T09:17:23.149Z",
		"size": 15374,
		"path": "../public/assets/_shell.reports-BUo9_GZc.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_hm7aQm = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_hm7aQm
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
