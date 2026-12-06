//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-CZEnVYfk.js
var manifest = {
	"3c5c39047c0aef874dc98f5bdc1eac080e2d9b609bdc402f3910764115efd8e8": {
		functionName: "generateWithAI_createServerFn_handler",
		importer: () => import("./_ssr/ai-BpMNF8tw.mjs")
	},
	"d8e29d5a55a7214507746e1486f7fe3fe7aac4162ad0b3e1b54e0329e765de7e": {
		functionName: "generateAuthenticatedAI_createServerFn_handler",
		importer: () => import("./_ssr/ai-BpMNF8tw.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
