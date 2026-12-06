globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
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
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-12-05T19:21:27.372Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-12-05T19:21:27.373Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/assets/agents-cEz79-0B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5e-5RLetjgeSOomV6we8y/z71MSCcg\"",
		"mtime": "2026-12-06T09:19:30.921Z",
		"size": 3166,
		"path": "../public/assets/agents-cEz79-0B.js"
	},
	"/assets/app-D9VdfqQF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b48-ib532MCOvU1Z+4ORCTtbHhtKdrs\"",
		"mtime": "2026-12-06T09:19:30.922Z",
		"size": 6984,
		"path": "../public/assets/app-D9VdfqQF.js"
	},
	"/assets/auth-DQnBvibg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11d8-GPw/V32SqkXv6KiY7QdVIRfXBlk\"",
		"mtime": "2026-12-06T09:19:30.923Z",
		"size": 4568,
		"path": "../public/assets/auth-DQnBvibg.js"
	},
	"/assets/billing-Cs09fjWG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a3c-2Bos7ENPBz+GQJhEnfkelwP+OwA\"",
		"mtime": "2026-12-06T09:19:30.923Z",
		"size": 2620,
		"path": "../public/assets/billing-Cs09fjWG.js"
	},
	"/assets/app-DwcsbPTr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e33-Jb+ONU3zTf4YehzEy1MQ2WwMAOc\"",
		"mtime": "2026-12-06T09:19:30.922Z",
		"size": 7731,
		"path": "../public/assets/app-DwcsbPTr.js"
	},
	"/assets/bot-BDcQpKUc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a-WfnmM4CQoUkSF22NTEr2Uwfl3hc\"",
		"mtime": "2026-12-06T09:19:30.924Z",
		"size": 314,
		"path": "../public/assets/bot-BDcQpKUc.js"
	},
	"/assets/clock-C70suzGc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-qA9q0UR+DlimO1xUP558U/rYScU\"",
		"mtime": "2026-12-06T09:19:30.926Z",
		"size": 155,
		"path": "../public/assets/clock-C70suzGc.js"
	},
	"/assets/button-B12evHp-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1352-k3f3KlmKLMpbmDjDWV1BiAgOOkk\"",
		"mtime": "2026-12-06T09:19:30.925Z",
		"size": 4946,
		"path": "../public/assets/button-B12evHp-.js"
	},
	"/assets/crown-Be6QPLyT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15c-cPLtsGayfvuPf4tEvRI4tYoSxJE\"",
		"mtime": "2026-12-06T09:19:30.926Z",
		"size": 348,
		"path": "../public/assets/crown-Be6QPLyT.js"
	},
	"/assets/data-DAOXheMF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b97-q7BN0Ju+RM0DJtzyCYvylTmmpLc\"",
		"mtime": "2026-12-06T09:19:30.926Z",
		"size": 2967,
		"path": "../public/assets/data-DAOXheMF.js"
	},
	"/assets/dist-B8iCFgQj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"244b-zwcle9HEbbNQiqqO6eQPAtntpkQ\"",
		"mtime": "2026-12-06T09:19:30.927Z",
		"size": 9291,
		"path": "../public/assets/dist-B8iCFgQj.js"
	},
	"/assets/dist-DI3E-sIc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c0-ymUs9QRmjMlf2ZMDmll6rm1cNdU\"",
		"mtime": "2026-12-06T09:19:30.928Z",
		"size": 704,
		"path": "../public/assets/dist-DI3E-sIc.js"
	},
	"/assets/history-B9LfnPcn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"df-bTi7npxS47aoFfT9xM0OCJKYifs\"",
		"mtime": "2026-12-06T09:19:30.928Z",
		"size": 223,
		"path": "../public/assets/history-B9LfnPcn.js"
	},
	"/assets/history-DkZ7ii5x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a7c-Hk/eD0q34a6Q8FiDCOD5k/Z3HQw\"",
		"mtime": "2026-12-06T09:19:30.930Z",
		"size": 2684,
		"path": "../public/assets/history-DkZ7ii5x.js"
	},
	"/assets/integrations-D5C3Br41.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d7-aeJ8wgKE9V0GQyLb/af5hVm9kvQ\"",
		"mtime": "2026-12-06T09:19:30.931Z",
		"size": 471,
		"path": "../public/assets/integrations-D5C3Br41.js"
	},
	"/assets/index-DJK9_T97.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c922-J+kVzPRgvf9rscx3NvJ7v1icmLg\"",
		"mtime": "2026-12-06T09:19:30.913Z",
		"size": 510242,
		"path": "../public/assets/index-DJK9_T97.js"
	},
	"/assets/jsx-runtime-ByaQ0wya.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2246-Gj4fxED/klRTPlxoTWmHhxgF1NQ\"",
		"mtime": "2026-12-06T09:19:30.932Z",
		"size": 8774,
		"path": "../public/assets/jsx-runtime-ByaQ0wya.js"
	},
	"/assets/label-B5tuZm_X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4be-5tCowhJEdna9hbGwjQTkkjvqcto\"",
		"mtime": "2026-12-06T09:19:30.933Z",
		"size": 1214,
		"path": "../public/assets/label-B5tuZm_X.js"
	},
	"/assets/loader-circle-DiyRKng0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"82-pe2UlrGJr6u/4GPgLOVktTVihiI\"",
		"mtime": "2026-12-06T09:19:30.933Z",
		"size": 130,
		"path": "../public/assets/loader-circle-DiyRKng0.js"
	},
	"/assets/link-DeW_tfii.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4bc-kKi/at2Hklp50Nk9jRuJxwdpfUg\"",
		"mtime": "2026-12-06T09:19:30.933Z",
		"size": 62652,
		"path": "../public/assets/link-DeW_tfii.js"
	},
	"/assets/log-out-DYJMDA4o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d8-gD10Io+ZfpxXlQ10rZUhl8Dfz10\"",
		"mtime": "2026-12-06T09:19:30.935Z",
		"size": 216,
		"path": "../public/assets/log-out-DYJMDA4o.js"
	},
	"/assets/message-square-C3FBLsXL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db-zj3IikOLg1n2Enhs6Vip5Gjqqa0\"",
		"mtime": "2026-12-06T09:19:30.935Z",
		"size": 219,
		"path": "../public/assets/message-square-C3FBLsXL.js"
	},
	"/assets/nexora-api-5cQ5Ug2C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"234d-yQCHF9MCOuK01rQGS7+5BFGum7s\"",
		"mtime": "2026-12-06T09:19:30.936Z",
		"size": 9037,
		"path": "../public/assets/nexora-api-5cQ5Ug2C.js"
	},
	"/assets/plug-KI7TvVC2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-hlUInsS12HvUXGatlRFcQpDGLus\"",
		"mtime": "2026-12-06T09:19:30.937Z",
		"size": 272,
		"path": "../public/assets/plug-KI7TvVC2.js"
	},
	"/assets/plus-sSP5QUFv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b-Z4X4FCvRVNDs1ID5jwZMUci7UYI\"",
		"mtime": "2026-12-06T09:19:30.937Z",
		"size": 139,
		"path": "../public/assets/plus-sSP5QUFv.js"
	},
	"/assets/pricing-BnMeLbIw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6f1-a17621zeCGntujYc1sgU65FtJd8\"",
		"mtime": "2026-12-06T09:19:30.938Z",
		"size": 1777,
		"path": "../public/assets/pricing-BnMeLbIw.js"
	},
	"/assets/profile-X34yRwWs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae4-IijXDW5ASiRhPO7dgQeN8jLtYJQ\"",
		"mtime": "2026-12-06T09:19:30.939Z",
		"size": 2788,
		"path": "../public/assets/profile-X34yRwWs.js"
	},
	"/assets/projects-qVJIneYO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c6-rRn9O9xuQJdZfWNENOOb6AKXQCY\"",
		"mtime": "2026-12-06T09:19:30.940Z",
		"size": 454,
		"path": "../public/assets/projects-qVJIneYO.js"
	},
	"/assets/PromptBox-CrGCZWxW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"134b-dihFhqNsmHoUwW31K0V7VY2F1HA\"",
		"mtime": "2026-12-06T09:19:30.915Z",
		"size": 4939,
		"path": "../public/assets/PromptBox-CrGCZWxW.js"
	},
	"/assets/react-dom-CdSXV3qk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f17-fwQbzvS5NMb8H+JnqMaEBd5y92Q\"",
		"mtime": "2026-12-06T09:19:30.940Z",
		"size": 3863,
		"path": "../public/assets/react-dom-CdSXV3qk.js"
	},
	"/assets/retryer-BQrjQA6n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a289-ael86LKEz6w+yH878VQJ7gQb+yA\"",
		"mtime": "2026-12-06T09:19:30.941Z",
		"size": 41609,
		"path": "../public/assets/retryer-BQrjQA6n.js"
	},
	"/assets/routes-CqoL3Trd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"67a7-6IquVc7A5MWEoRD+M7zDYnAMlIM\"",
		"mtime": "2026-12-06T09:19:30.941Z",
		"size": 26535,
		"path": "../public/assets/routes-CqoL3Trd.js"
	},
	"/assets/Site-C4hHXhEA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"77a-Fe5JxfP73quWSRdNiuDeBhpXRgY\"",
		"mtime": "2026-12-06T09:19:30.916Z",
		"size": 1914,
		"path": "../public/assets/Site-C4hHXhEA.js"
	},
	"/assets/settings-C6v3uhY5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1be-GSpH67xJ0KW1A0/qYRCP1gik45c\"",
		"mtime": "2026-12-06T09:19:30.942Z",
		"size": 446,
		"path": "../public/assets/settings-C6v3uhY5.js"
	},
	"/assets/studio-CDptVlGK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ba5-ptgtyczBDfU+P7ZNxrLifb2gttw\"",
		"mtime": "2026-12-06T09:19:30.943Z",
		"size": 2981,
		"path": "../public/assets/studio-CDptVlGK.js"
	},
	"/assets/styles-DwGjgM9k.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1445c-SLMaO9JZb97B4UWmVbqY8qz1RMM\"",
		"mtime": "2026-12-06T09:19:30.958Z",
		"size": 83036,
		"path": "../public/assets/styles-DwGjgM9k.css"
	},
	"/assets/tools-GHx7mVK0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c4-rXP8kmlryH4QA0fwg68iAut+VaM\"",
		"mtime": "2026-12-06T09:19:30.943Z",
		"size": 452,
		"path": "../public/assets/tools-GHx7mVK0.js"
	},
	"/assets/trash-2-C41zC39x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13a-tWmgiquSJL/9GVqkSei6Rsu/ib0\"",
		"mtime": "2026-12-06T09:19:30.944Z",
		"size": 314,
		"path": "../public/assets/trash-2-C41zC39x.js"
	},
	"/assets/ui-BebxdqNY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80ff-qhUiSZiCqJ7/Hza9GejQutifYIk\"",
		"mtime": "2026-12-06T09:19:30.945Z",
		"size": 33023,
		"path": "../public/assets/ui-BebxdqNY.js"
	},
	"/assets/useMatch-De4tn61d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"927-yNy4KnAHt9WOGhWUtWZmWIFXPy4\"",
		"mtime": "2026-12-06T09:19:30.946Z",
		"size": 2343,
		"path": "../public/assets/useMatch-De4tn61d.js"
	},
	"/assets/useMutation-DM8IMtnj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"939-2Wj4dQXtkk0ehCF5Nah/kZP5/Uc\"",
		"mtime": "2026-12-06T09:19:30.947Z",
		"size": 2361,
		"path": "../public/assets/useMutation-DM8IMtnj.js"
	},
	"/assets/useNavigate-Doo6ilch.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e4-x7JwaENlmOH4XIloGtPYWW4ZxS4\"",
		"mtime": "2026-12-06T09:19:30.947Z",
		"size": 228,
		"path": "../public/assets/useNavigate-Doo6ilch.js"
	},
	"/assets/useQuery-Cr7X1y7D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f40-k1OgYqS7lzi32YjKtAGQQiSzibg\"",
		"mtime": "2026-12-06T09:19:30.948Z",
		"size": 8e3,
		"path": "../public/assets/useQuery-Cr7X1y7D.js"
	},
	"/assets/useRouter-DPwrsw2S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40e-Jmc22Zpow79rKbPFEuL1Ia9xJC4\"",
		"mtime": "2026-12-06T09:19:30.953Z",
		"size": 1038,
		"path": "../public/assets/useRouter-DPwrsw2S.js"
	},
	"/assets/wand-sparkles-C4dLtJwr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f3-x79pMAVSqBQD2NoPPsz2HcrsZiw\"",
		"mtime": "2026-12-06T09:19:30.953Z",
		"size": 499,
		"path": "../public/assets/wand-sparkles-C4dLtJwr.js"
	},
	"/assets/workflow-BGGOE-gO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-ozGK9Dvz2BGzI4JObhswVY0V/Us\"",
		"mtime": "2026-12-06T09:19:30.954Z",
		"size": 251,
		"path": "../public/assets/workflow-BGGOE-gO.js"
	},
	"/assets/workflows-BtSI4D9d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d0-afjszreCcZMPkt/6m0o9RWHKAFc\"",
		"mtime": "2026-12-06T09:19:30.955Z",
		"size": 464,
		"path": "../public/assets/workflows-BtSI4D9d.js"
	},
	"/assets/workspace-Cyl-j5eA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184b-W1WZ1c+rv/OTw9DoxNPZSKQK4KQ\"",
		"mtime": "2026-12-06T09:19:30.955Z",
		"size": 6219,
		"path": "../public/assets/workspace-Cyl-j5eA.js"
	},
	"/assets/workspace-w4JtEeYs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a011-y5NJ1O2sDrfzbVm+miU8auw7DsY\"",
		"mtime": "2026-12-06T09:19:30.956Z",
		"size": 40977,
		"path": "../public/assets/workspace-w4JtEeYs.js"
	},
	"/assets/zap-Cpz__IyI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f8-5Hjvhzu+T4XFhbzSk3mcdFljkRs\"",
		"mtime": "2026-12-06T09:19:30.957Z",
		"size": 248,
		"path": "../public/assets/zap-Cpz__IyI.js"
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
var _lazy_ydJnF_ = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_ydJnF_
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
