import { N as CodeXml, R as ChartColumn, c as Sparkles, k as FileText, m as PenLine, u as Search, z as CalendarCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/data-D9HxYk90.js
var agents = [
	{
		id: "research",
		name: "Research Agent",
		role: "Researcher",
		icon: Search,
		description: "Gathers information, organizes sources and writes research reports.",
		tools: ["search_web", "generate_report"]
	},
	{
		id: "writing",
		name: "Writing Agent",
		role: "Writer",
		icon: PenLine,
		description: "Blogs, articles, emails, reports and documentation.",
		tools: ["generate_content"]
	},
	{
		id: "coding",
		name: "Coding Agent",
		role: "Engineer",
		icon: CodeXml,
		description: "Generates, explains, debugs and reviews code.",
		tools: ["generate_content"]
	},
	{
		id: "document",
		name: "Document Agent",
		role: "Analyst",
		icon: FileText,
		description: "Summarizes PDFs, extracts information and answers questions.",
		tools: ["analyze_document"]
	},
	{
		id: "data",
		name: "Data Analyst Agent",
		role: "Data analyst",
		icon: ChartColumn,
		description: "Analyzes CSV files, finds statistical insights and builds charts.",
		tools: ["analyze_dataset"]
	},
	{
		id: "creative",
		name: "Creative Agent",
		role: "Creative",
		icon: Sparkles,
		description: "Scripts, marketing ideas, image prompts and content concepts.",
		tools: ["generate_content"]
	},
	{
		id: "productivity",
		name: "Productivity Agent",
		role: "Planner",
		icon: CalendarCheck,
		description: "Task planning, scheduling help and meeting preparation.",
		tools: ["execute_workflow"]
	}
];
var plans = [
	{
		name: "Free",
		price: "₹0",
		period: "forever",
		features: [
			"50 AI messages / day",
			"3 custom agents",
			"Basic AI tools",
			"1 workflow"
		],
		cta: "Get started"
	},
	{
		name: "Pro",
		price: "₹799",
		period: "per month",
		features: [
			"Unlimited messages",
			"25 custom agents",
			"Multi-agent collaboration",
			"20 workflows",
			"All integrations"
		],
		cta: "Upgrade to Pro",
		featured: true
	},
	{
		name: "Business",
		price: "₹2,499",
		period: "per month",
		features: [
			"Everything in Pro",
			"Unlimited agents & workflows",
			"Team workspace",
			"Priority support"
		],
		cta: "Contact sales"
	}
];
//#endregion
export { plans as n, agents as t };
