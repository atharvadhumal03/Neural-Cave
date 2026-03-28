import { projects, Project } from "@/lib/data";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface OutputLine {
  text: string;
  color?: "green" | "cyan" | "yellow" | "red" | "dim" | "default";
  clickAction?: { type: "run"; command: string } | { type: "href"; url: string };
}

export interface TerminalOutput {
  lines: OutputLine[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function findProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id.toLowerCase());
}

function formatLs(): TerminalOutput {
  const header: OutputLine[] = [
    { text: "projects/", color: "cyan" },
    { text: "──────────────────────────────────────────────────────", color: "dim" },
    { text: "  ID                   TAGLINE                              BADGE", color: "dim" },
    { text: "──────────────────────────────────────────────────────", color: "dim" },
  ];

  const rows: OutputLine[] = projects.map((p) => {
    const id = p.id.padEnd(22);
    const tagline = p.tagline.length > 38 ? p.tagline.slice(0, 35) + "..." : p.tagline.padEnd(38);
    const badge = p.badge ?? "";
    return {
      text: `  ${id} ${tagline} ${badge}`,
      color: "default",
      clickAction: { type: "run", command: `cat ${p.id}` },
    };
  });

  const footer: OutputLine[] = [
    { text: "──────────────────────────────────────────────────────", color: "dim" },
    {
      text: `${projects.length} project${projects.length !== 1 ? "s" : ""}  — click a row or run: cat <id>`,
      color: "dim",
    },
  ];

  return { lines: [...header, ...rows, ...footer] };
}

function formatCat(project: Project): TerminalOutput {
  const lines: OutputLine[] = [
    { text: "─".repeat(54), color: "dim" },
    { text: `  ${project.title}`, color: "green" },
    { text: `  ${project.tagline}`, color: "default" },
  ];

  if (project.badge) {
    lines.push({ text: `  ${project.badge}`, color: "yellow" });
  }

  lines.push(
    { text: "─".repeat(54), color: "dim" },
    { text: "" },
    { text: "  DESCRIPTION", color: "cyan" },
    { text: `  ${project.description}`, color: "default" },
    { text: "" },
    { text: "  TECH STACK", color: "cyan" },
    { text: `  ${project.tech.join(" · ")}`, color: "dim" },
    { text: "" },
    { text: "  LINKS", color: "cyan" },
  );

  if (project.github) {
    lines.push({
      text: `  GitHub  →  ${project.github}`,
      color: "green",
      clickAction: { type: "href", url: project.github },
    });
  }

  if (project.demo) {
    lines.push({
      text: `  Demo    →  ${project.demo}`,
      color: "cyan",
      clickAction: { type: "href", url: project.demo },
    });
  }

  if (!project.github && !project.demo) {
    lines.push({ text: "  No links available", color: "dim" });
  }

  lines.push({ text: "─".repeat(54), color: "dim" });

  return { lines };
}

// ─── Command Parser ───────────────────────────────────────────────────────────

export function parseCommand(input: string): TerminalOutput | "clear" {
  const trimmed = input.trim();
  const parts = trimmed.split(/\s+/);
  const cmd = parts[0]?.toLowerCase() ?? "";
  const args = parts.slice(1);

  switch (cmd) {
    case "help": {
      return {
        lines: [
          { text: "Available commands:", color: "cyan" },
          { text: "" },
          { text: "  help                — show this help message", color: "default" },
          { text: "  ls                  — list all projects", color: "default" },
          { text: "  cat <id>            — show project details", color: "default" },
          { text: "  open <id>           — open project on GitHub", color: "default" },
          { text: "  open <id> --demo    — open live demo (if available)", color: "default" },
          { text: "  featured            — show the featured project", color: "default" },
          { text: "  clear               — clear the terminal", color: "default" },
          { text: "" },
          { text: "Project IDs:", color: "dim" },
          {
            text: `  ${projects.map((p) => p.id).join("  ")}`,
            color: "green",
          },
        ],
      };
    }

    case "ls": {
      return formatLs();
    }

    case "cat": {
      const id = args[0];
      if (!id) {
        return {
          lines: [
            { text: "Usage: cat <project-id>", color: "yellow" },
            {
              text: `IDs: ${projects.map((p) => p.id).join(", ")}`,
              color: "dim",
            },
          ],
        };
      }
      const project = findProject(id);
      if (!project) {
        return {
          lines: [
            { text: `cat: ${id}: No such project`, color: "red" },
            {
              text: `Available IDs: ${projects.map((p) => p.id).join(", ")}`,
              color: "dim",
            },
          ],
        };
      }
      return formatCat(project);
    }

    case "open": {
      const id = args[0];
      const isDemo = args.includes("--demo");

      if (!id) {
        return {
          lines: [
            { text: "Usage: open <project-id> [--demo]", color: "yellow" },
          ],
        };
      }

      const project = findProject(id);
      if (!project) {
        return {
          lines: [
            { text: `open: ${id}: No such project`, color: "red" },
            {
              text: `Available IDs: ${projects.map((p) => p.id).join(", ")}`,
              color: "dim",
            },
          ],
        };
      }

      if (isDemo) {
        if (!project.demo) {
          return {
            lines: [
              { text: `No demo URL available for "${project.id}"`, color: "yellow" },
              { text: `Try: open ${project.id}  (opens GitHub instead)`, color: "dim" },
            ],
          };
        }
        if (typeof window !== "undefined") window.open(project.demo, "_blank");
        return {
          lines: [
            { text: `Opening demo for ${project.title}…`, color: "green" },
            {
              text: project.demo,
              color: "cyan",
              clickAction: { type: "href", url: project.demo },
            },
          ],
        };
      }

      if (!project.github) {
        return {
          lines: [
            { text: `No GitHub URL available for "${project.id}"`, color: "yellow" },
          ],
        };
      }
      if (typeof window !== "undefined") window.open(project.github, "_blank");
      return {
        lines: [
          { text: `Opening GitHub for ${project.title}…`, color: "green" },
          {
            text: project.github,
            color: "cyan",
            clickAction: { type: "href", url: project.github },
          },
        ],
      };
    }

    case "featured": {
      const featured = projects.find((p) => p.featured);
      if (!featured) {
        return { lines: [{ text: "No featured project found.", color: "yellow" }] };
      }
      return formatCat(featured);
    }

    case "clear": {
      return "clear";
    }

    case "": {
      return { lines: [] };
    }

    default: {
      return {
        lines: [
          { text: `${cmd}: command not found`, color: "red" },
          { text: "Type help to see available commands.", color: "dim" },
        ],
      };
    }
  }
}

// ─── Tab Completions ──────────────────────────────────────────────────────────

const BASE_COMMANDS = ["help", "ls", "cat", "open", "featured", "clear"];
const PROJECT_IDS = projects.map((p) => p.id);

export function getCompletions(partial: string): string[] {
  const trimmed = partial.trimStart();
  const parts = trimmed.split(/\s+/);

  // Completing the command itself
  if (parts.length <= 1) {
    const prefix = parts[0] ?? "";
    return BASE_COMMANDS.filter((c) => c.startsWith(prefix));
  }

  const cmd = parts[0].toLowerCase();
  const idPartial = parts[1] ?? "";

  // cat / open take a project ID as the second token
  if (cmd === "cat" || cmd === "open") {
    const matches = PROJECT_IDS.filter((id) => id.startsWith(idPartial));
    return matches.map((id) => `${cmd} ${id}`);
  }

  return [];
}
