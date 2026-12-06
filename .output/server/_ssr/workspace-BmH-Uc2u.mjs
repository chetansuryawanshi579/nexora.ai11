import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/workspace-BmH-Uc2u.js
function seo(title, description) {
	const t = `${title} · NEXORA AI`;
	return { meta: [
		{ title: t },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: t
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] };
}
var $$splitComponentImporter = () => import("./workspace-BrnHZmmQ.mjs");
var Route = createFileRoute("/app/workspace")({
	validateSearch: (search) => ({ c: typeof search["c"] === "string" ? search["c"] : void 0 }),
	head: () => seo("AI Workspace", "Chat with NEXORA's orchestrator and specialized agents."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { seo as n, Route as t };
