import { n as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, a as AccordionTrigger$1, i as AccordionItem$1, n as AccordionContent$1, r as AccordionHeader, t as Accordion$1, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { B as Brain, H as Bot, I as ChevronDown, L as Check, T as Layers, W as ArrowRight, g as Network, p as Plug, r as Workflow, t as Zap, v as MessageSquare } from "../_libs/lucide-react.mjs";
import { a as Pill, n as Glass, o as cn, r as Logo } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as plans, t as agents } from "./data-D9HxYk90.mjs";
import { n as SiteNav, t as SiteFooter } from "./Site-DvC03SNf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BFTOV5Po.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Accordion = Accordion$1;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionItem$1, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionHeader, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionTrigger$1, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = AccordionTrigger$1.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent$1, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = AccordionContent$1.displayName;
var faqs = [
	["What is NEXORA AI?", "An all-in-one AI workspace where you chat with AI, build specialized agents, automate workflows and coordinate multiple agents together."],
	["Which AI powers NEXORA?", "Google Gemini is the primary intelligence engine behind every agent and the orchestrator."],
	["Can I build my own agents?", "Yes. Describe the agent in plain language in Agent Studio and NEXORA turns it into a ready-to-test configuration."],
	["Is there a free plan?", "Yes. The Free plan includes daily messages, a few custom agents and basic tools."]
];
function Section({ id, eyebrow, title, text, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: "mx-auto max-w-6xl px-5 py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.2em] text-highlight",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl",
				children: title
			}),
			text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-muted-foreground",
				children: text
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children
			})
		]
	});
}
function WorkspacePreview() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
		className: "mx-auto mt-16 grid max-w-5xl grid-cols-[200px_1fr] overflow-hidden p-0 shadow-glow max-md:grid-cols-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "space-y-1 border-r border-border bg-sidebar p-4 text-xs text-muted-foreground max-md:hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "mb-4 text-sm text-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-lg bg-sidebar-accent px-3 py-2 text-foreground",
					children: "+ New Chat"
				}),
				[
					"Overview",
					"AI Workspace",
					"My Agents",
					"Agent Studio",
					"Workflows",
					"Integrations"
				].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-3 py-1.5",
					children: x
				}, x))
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center px-6 py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "orb size-14" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg",
					children: "Ready to Create Something New?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Research a topic" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Build a workflow" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Write code" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "glass mt-4 w-full max-w-lg rounded-xl p-4 text-left text-sm text-muted-foreground",
					children: "✦ Research AI automation trends and prepare a presentation…"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid w-full max-w-lg grid-cols-3 gap-2 text-[11px]",
					children: [
						"Research Agent",
						"Writing Agent",
						"Data Agent"
					].map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass rounded-lg p-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-medium text-foreground",
							children: a
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: i < 2 ? "text-success" : "text-warning",
							children: i < 2 ? "Completed" : "Running…"
						})]
					}, a))
				})
			]
		})]
	});
}
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNav, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 pt-20 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
					className: "mx-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-3 text-highlight" }), "Powered by Google Gemini"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-gradient mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl",
					children: "Meet your AI team."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-foreground/80",
					children: "Chat with Google Gemini, build custom AI agents, and automate tasks—all from one workspace."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						className: "bg-gradient-primary shadow-glow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/auth",
							children: ["Get Started ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						variant: "secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/workspace",
							children: "Preview"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspacePreview, {})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			eyebrow: "The problem",
			title: "Too many AI tools. Too much switching.",
			text: "Chat in one app, write in another, automate in a third. Context gets lost and work slows down.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-3",
				children: [
					"Scattered tools and subscriptions",
					"No shared context between AIs",
					"Manual copy-paste between steps"
				].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glass, {
					className: "p-5 text-sm text-muted-foreground",
					children: p
				}, p))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			id: "features",
			eyebrow: "The solution",
			title: "One platform. Multiple AI agents. One intelligent workspace.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					[
						MessageSquare,
						"Universal Workspace",
						"Describe any goal in plain language."
					],
					[
						Bot,
						"Agent Studio",
						"Build specialized agents in minutes."
					],
					[
						Workflow,
						"Automation",
						"Turn repeat work into workflows."
					],
					[
						Plug,
						"Integrations",
						"Connect the APIs and apps you use."
					]
				].map(([I, t, d]) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "size-5 text-highlight" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 font-medium",
								children: t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: d
							})
						]
					}, t);
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			eyebrow: "Core capabilities",
			title: "Specialized agents for every kind of work",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: agents.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
					className: "p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(a.icon, { className: "size-5 text-highlight" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-medium",
							children: a.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: a.description
						})
					]
				}, a.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			eyebrow: "Multi-agent collaboration",
			title: "Agents that plan, delegate and deliver together",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glass, {
				className: "grid gap-3 p-6 md:grid-cols-5",
				children: [
					[
						Brain,
						"Orchestrator",
						"Understands the goal"
					],
					[
						Layers,
						"Plan",
						"Breaks it into tasks"
					],
					[
						Network,
						"Delegate",
						"Assigns agents"
					],
					[
						Zap,
						"Execute",
						"Runs tools & workflows"
					],
					[
						Check,
						"Deliver",
						"Combines results"
					]
				].map(([I, t, d], i) => {
					const Icon = I;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-secondary p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-5 place-items-center rounded-full bg-gradient-primary text-[10px] text-primary-foreground",
									children: i + 1
								}), t]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "mt-3 size-5 text-highlight" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm",
								children: d
							})
						]
					}, t);
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			eyebrow: "Agent Studio & Automation",
			title: "Describe it. NEXORA builds it.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
					className: "p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Agent Studio"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 rounded-xl bg-secondary p-4 text-sm",
							children: "\"Create an agent that researches programming topics and turns them into beginner-friendly tutorials.\""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Name"
									}), "Tutorial Builder"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Tools"
									}), "search_web, generate_content"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-success",
										children: "Ready to test"
									})]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
					className: "p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Workflow"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3",
						children: [
							"New form submission",
							"Research Agent enriches lead",
							"Writing Agent drafts reply",
							"Send via Gmail"
						].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-xl bg-secondary p-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-6 place-items-center rounded-full bg-accent text-xs",
								children: i + 1
							}), s]
						}, s))
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			eyebrow: "Integrations",
			title: "Works with the tools you already use",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-3",
				children: [
					"Gmail",
					"Google Drive",
					"Slack",
					"Notion",
					"GitHub",
					"Google Sheets",
					"Webhooks",
					"Custom APIs"
				].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
					className: "px-4 py-2 text-sm",
					children: x
				}, x))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			id: "how",
			eyebrow: "How it works",
			title: "From idea to result in three steps",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-3",
				children: [
					["Describe", "Tell NEXORA what you want to accomplish."],
					["Orchestrate", "Gemini plans the work and picks the right agents."],
					["Deliver", "Get finished reports, code, content or automations."]
				].map(([t, d], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
					className: "p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-3xl font-semibold text-highlight",
							children: ["0", i + 1]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-medium",
							children: t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: d
						})
					]
				}, t))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			eyebrow: "Pricing",
			title: "Start free. Scale when you're ready.",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-3",
				children: plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
					className: `p-6 ${p.featured ? "shadow-glow ring-1 ring-primary" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-medium",
						children: p.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-3xl font-semibold",
						children: [p.price, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm font-normal text-muted-foreground",
							children: [" ", p.period]
						})]
					})]
				}, p.name))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "secondary",
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/pricing",
					children: ["Compare plans ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			id: "faq",
			eyebrow: "FAQ",
			title: "Questions, answered",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glass, {
				className: "px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
					type: "single",
					collapsible: true,
					children: faqs.map(([q, a]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
						value: q,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, { children: q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
							className: "text-muted-foreground",
							children: a
						})]
					}, q))
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
	] });
}
//#endregion
export { Landing as component };
