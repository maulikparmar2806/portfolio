import { CONTACT, EDUCATION, EXPERIENCE, PROJECTS, RESUME, SERVICES, SKILL_CATEGORIES } from "@/lib/portfolio";

export type OutputKind = "command" | "text" | "muted" | "success" | "error" | "accent" | "pair";

export interface OutputLine {
  kind: OutputKind;
  text: string;
  detail?: string;
}

export type TerminalAction =
  | { type: "scroll"; target: string }
  | { type: "top" }
  | { type: "teleport"; path: string; label: string; target: string | null }
  | { type: "download"; href: string; fileName: string }
  | { type: "clear" };

export interface TimedLine {
  line: OutputLine;
  delayMs: number;
}

export interface CommandResult {
  lines: OutputLine[];
  steps?: TimedLine[];
  action?: TerminalAction;
}

interface NavTarget {
  key: string;
  aliases: string[];
  label: string;
  action: TerminalAction;
}

export const NAV_TARGETS: NavTarget[] = [
  { key: "home", aliases: ["top"], label: "Top of page", action: { type: "top" } },
  { key: "about", aliases: ["whoami"], label: "About", action: { type: "scroll", target: "about" } },
  { key: "services", aliases: [], label: "Services", action: { type: "scroll", target: "services" } },
  { key: "stack", aliases: ["skills"], label: "Stack", action: { type: "scroll", target: "stack" } },
  { key: "experience", aliases: ["exp", "work-history"], label: "Experience", action: { type: "scroll", target: "experience" } },
  { key: "projects", aliases: ["work"], label: "Projects", action: { type: "scroll", target: "projects" } },
  { key: "education", aliases: ["edu"], label: "Education", action: { type: "scroll", target: "education" } },
  { key: "contact", aliases: ["meet", "hire"], label: "Contact", action: { type: "scroll", target: "contact" } },
  { key: "resume", aliases: ["cv"], label: "Download resume", action: { type: "download", href: RESUME.href, fileName: RESUME.fileName } },
];

const COMMANDS: { name: string; description: string }[] = [
  { name: "help", description: "Show available commands" },
  { name: "welcome", description: "Replay the visitor greeting" },
  { name: "go <section>", description: "Jump to a section (try: go projects)" },
  { name: "menu", description: "List every section you can go to" },
  { name: "whoami", description: "Who is Maulik?" },
  { name: "services", description: "What I can build for you" },
  { name: "stack", description: "Core tech stack" },
  { name: "experience", description: "Work history" },
  { name: "projects", description: "List selected projects" },
  { name: "education", description: "Degrees and universities" },
  { name: "deploy", description: "Ship something to production" },
  { name: "meet", description: "Let's meet — open contact section" },
  { name: "clear", description: "Clear screen and resume live logs" },
];

export const QUICK_COMMANDS = ["welcome", "help", "go projects", "deploy", "meet"];

const COMPLETIONS = [
  ...COMMANDS.map((c) => c.name.split(" ")[0]),
  "contact",
  "date",
  "echo",
  "exit",
  "ls",
  "sudo meet maulik",
  ...NAV_TARGETS.map((t) => `go ${t.key}`),
  "go meet",
];

const findTarget = (name: string) =>
  NAV_TARGETS.find((t) => t.key === name || t.aliases.includes(name));

const menuLines = (): OutputLine[] => [
  { kind: "accent", text: "Available sections:" },
  ...NAV_TARGETS.map((t) => ({ kind: "pair" as const, text: t.key, detail: t.label })),
  { kind: "muted", text: "Usage: go <section>" },
];

function goTo(arg: string): CommandResult {
  if (!arg) return { lines: menuLines() };

  const target = findTarget(arg);
  if (!target) {
    return {
      lines: [
        { kind: "error", text: `go: unknown section "${arg}"` },
        { kind: "muted", text: "Type 'menu' to see all sections." },
      ],
    };
  }

  const { action } = target;
  if (action.type === "scroll" || action.type === "top") {
    return {
      lines: [{ kind: "muted", text: `Opening secure tunnel to ${target.label}…` }],
      action: {
        type: "teleport",
        path: target.key,
        label: target.label,
        target: action.type === "scroll" ? action.target : null,
      },
    };
  }

  const verb = action.type === "download" ? "Downloading resume" : `Navigating to ${target.label}`;
  return { lines: [{ kind: "success", text: `→ ${verb}… ✓` }], action };
}

export function runCommand(rawInput: string): CommandResult {
  const input = rawInput.trim().replace(/\s+/g, " ");
  const [command = "", ...rest] = input.toLowerCase().split(" ");
  const arg = rest.join(" ");

  switch (command) {
    case "":
      return { lines: [] };

    case "help":
      return {
        lines: [
          { kind: "accent", text: "Available commands:" },
          ...COMMANDS.map((c) => ({ kind: "pair" as const, text: c.name, detail: c.description })),
          { kind: "muted", text: "Tip: Tab autocompletes, ↑/↓ browse history." },
        ],
      };

    case "welcome":
    case "./welcome":
      return {
        lines: [{ kind: "success", text: "[OK] ✓ Welcome in, explorer!" }],
        steps: [
          { line: { kind: "text", text: "[INFO] You found the interactive terminal · +10 pts" }, delayMs: 350 },
          { line: { kind: "accent", text: "[API] GET /help · 200 OK · give it a try" }, delayMs: 350 },
          { line: { kind: "muted", text: "[CACHE] Tip: click a chip below — 'deploy' is fun" }, delayMs: 350 },
        ],
      };

    case "go":
    case "cd":
      return goTo(arg);

    case "menu":
    case "ls":
      return { lines: menuLines() };

    case "whoami":
      return {
        lines: [
          { kind: "accent", text: "Maulik Parmar" },
          { kind: "text", text: `${EXPERIENCE[0].role} @ ${EXPERIENCE[0].company}` },
          { kind: "muted", text: `Backend · Cloud · DevOps · AI/LLM · ${CONTACT.base} (IST)` },
          { kind: "success", text: `● ${CONTACT.availability}` },
        ],
      };

    case "services":
      return {
        lines: [
          ...SERVICES.map((s, i) => ({ kind: "pair" as const, text: String(i + 1).padStart(2, "0"), detail: s.title })),
          { kind: "muted", text: "Run 'go services' for details." },
        ],
      };

    case "stack":
    case "skills":
      return {
        lines: [
          ...SKILL_CATEGORIES.map((c) => ({
            kind: "pair" as const,
            text: c.id,
            detail: c.skills
              .filter((s) => s.core)
              .map((s) => s.name)
              .join(" · "),
          })),
          { kind: "muted", text: "Run 'go stack' to explore every tool." },
        ],
      };

    case "projects":
      return {
        lines: [
          ...PROJECTS.map((p, i) => ({
            kind: "pair" as const,
            text: String(i + 1).padStart(2, "0"),
            detail: `${p.title} · ${p.category}`,
          })),
          { kind: "muted", text: "Run 'go projects' for details." },
        ],
      };

    case "education":
    case "edu":
      return {
        lines: [
          ...EDUCATION.map((e) => ({ kind: "pair" as const, text: e.period, detail: `${e.degree} · ${e.institution}` })),
          { kind: "muted", text: "Run 'go education' for details." },
        ],
      };

    case "experience":
      return {
        lines: [
          ...EXPERIENCE.map((e) => ({ kind: "pair" as const, text: e.period, detail: `${e.role} · ${e.company}` })),
          { kind: "muted", text: "Run 'go experience' for details." },
        ],
      };

    case "meet":
    case "contact":
      return {
        lines: [
          { kind: "pair", text: "email", detail: CONTACT.email },
          { kind: "pair", text: "linkedin", detail: CONTACT.linkedinHandle },
          { kind: "pair", text: "reply", detail: CONTACT.responseTime },
          { kind: "success", text: "→ Let's meet! Opening Contact… ✓" },
        ],
        action: { type: "scroll", target: "contact" },
      };

    case "deploy":
      return {
        lines: [{ kind: "muted", text: "Starting deployment pipeline…" }],
        steps: [
          { line: { kind: "text", text: "[1/4] Running tests · 42 passed" }, delayMs: 500 },
          { line: { kind: "text", text: "[2/4] docker build -t portfolio:latest ✓" }, delayMs: 650 },
          { line: { kind: "text", text: "[3/4] Pushing image to AWS ECR ✓" }, delayMs: 650 },
          { line: { kind: "text", text: "[4/4] Rolling update · 0 downtime ✓" }, delayMs: 650 },
          { line: { kind: "success", text: "✓ Deployed to ap-south-1 · all systems green" }, delayMs: 500 },
        ],
      };

    case "sudo":
      if (arg === "meet maulik" || arg === "hire maulik") {
        return {
          lines: [
            { kind: "success", text: "[sudo] Permission granted ✓" },
            { kind: "text", text: "✓ Meeting invite ready. Opening the contact form…" },
          ],
          action: { type: "scroll", target: "contact" },
        };
      }
      return {
        lines: [{ kind: "error", text: "visitor is not in the sudoers file. Try: sudo meet maulik" }],
      };

    case "date":
      return {
        lines: [
          {
            kind: "text",
            text: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST",
          },
        ],
      };

    case "echo":
      return { lines: [{ kind: "text", text: rawInput.trim().slice(5) }] };

    case "clear":
    case "exit":
      return { lines: [], action: { type: "clear" } };

    default:
      return {
        lines: [
          { kind: "error", text: `command not found: ${command}` },
          { kind: "muted", text: "Type 'help' to see available commands." },
        ],
      };
  }
}

export function completeInput(input: string): string | null {
  const normalized = input.trimStart().toLowerCase();
  if (!normalized) return null;

  const matches = COMPLETIONS.filter((c) => c.startsWith(normalized) && c !== normalized);
  if (matches.length === 0) return null;

  let prefix = matches[0];
  for (const match of matches) {
    while (!match.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix.length > normalized.length ? prefix : matches.length === 1 ? matches[0] : null;
}
