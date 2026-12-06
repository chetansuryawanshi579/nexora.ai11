import {
  Search, PenLine, Code2, FileText, BarChart3, Sparkles, CalendarCheck, GraduationCap, Workflow,
  type LucideIcon,
} from "lucide-react";

export type Agent = { id: string; name: string; role: string; description: string; icon: LucideIcon; tools: string[] };

export const agents: Agent[] = [
  { id: "research", name: "Research Agent", role: "Researcher", icon: Search, description: "Gathers information, organizes sources and writes research reports.", tools: ["search_web", "generate_report"] },
  { id: "writing", name: "Writing Agent", role: "Writer", icon: PenLine, description: "Blogs, articles, emails, reports and documentation.", tools: ["generate_content"] },
  { id: "coding", name: "Coding Agent", role: "Engineer", icon: Code2, description: "Generates, explains, debugs and reviews code.", tools: ["generate_content"] },
  { id: "document", name: "Document Agent", role: "Analyst", icon: FileText, description: "Summarizes PDFs, extracts information and answers questions.", tools: ["analyze_document"] },
  { id: "data", name: "Data Analyst Agent", role: "Data analyst", icon: BarChart3, description: "Analyzes CSV files, finds statistical insights and builds charts.", tools: ["analyze_dataset"] },
  { id: "creative", name: "Creative Agent", role: "Creative", icon: Sparkles, description: "Scripts, marketing ideas, image prompts and content concepts.", tools: ["generate_content"] },
  { id: "productivity", name: "Productivity Agent", role: "Planner", icon: CalendarCheck, description: "Task planning, scheduling help and meeting preparation.", tools: ["execute_workflow"] },
];

export type Tool = { name: string; category: string; description: string; output: string; agent: string; icon: LucideIcon };

export const toolCategories = ["All", "Research", "Writing", "Coding", "Documents", "Data Analysis", "Creativity", "Productivity", "Learning", "Automation"];

export const tools: Tool[] = [
  { name: "Topic Researcher", category: "Research", description: "Research any topic and get a sourced summary.", output: "Report", agent: "Research Agent", icon: Search },
  { name: "Blog Writer", category: "Writing", description: "Turn an idea into a structured blog post.", output: "Article", agent: "Writing Agent", icon: PenLine },
  { name: "Email Composer", category: "Writing", description: "Write clear, professional emails in seconds.", output: "Text", agent: "Writing Agent", icon: PenLine },
  { name: "Code Generator", category: "Coding", description: "Generate production-ready code from a description.", output: "Code", agent: "Coding Agent", icon: Code2 },
  { name: "Code Reviewer", category: "Coding", description: "Get a review with bugs and improvements.", output: "Review", agent: "Coding Agent", icon: Code2 },
  { name: "PDF Summarizer", category: "Documents", description: "Upload a PDF and get the key points.", output: "Summary", agent: "Document Agent", icon: FileText },
  { name: "CSV Insights", category: "Data Analysis", description: "Find trends and statistics in your data.", output: "Insights + chart", agent: "Data Analyst Agent", icon: BarChart3 },
  { name: "Script Writer", category: "Creativity", description: "Video and podcast scripts from a brief.", output: "Script", agent: "Creative Agent", icon: Sparkles },
  { name: "Task Planner", category: "Productivity", description: "Break a goal into a step-by-step plan.", output: "Plan", agent: "Productivity Agent", icon: CalendarCheck },
  { name: "Concept Explainer", category: "Learning", description: "Explain any concept at your level.", output: "Lesson", agent: "Writing Agent", icon: GraduationCap },
  { name: "Workflow Builder", category: "Automation", description: "Describe an automation and build it.", output: "Workflow", agent: "Productivity Agent", icon: Workflow },
];

export const plans = [
  { name: "Free", price: "₹0", period: "forever", features: ["50 AI messages / day", "3 custom agents", "Basic AI tools", "1 workflow"], cta: "Get started" },
  { name: "Pro", price: "₹799", period: "per month", features: ["Unlimited messages", "25 custom agents", "Multi-agent collaboration", "20 workflows", "All integrations"], cta: "Upgrade to Pro", featured: true },
  { name: "Business", price: "₹2,499", period: "per month", features: ["Everything in Pro", "Unlimited agents & workflows", "Team workspace", "Priority support"], cta: "Contact sales" },
];
