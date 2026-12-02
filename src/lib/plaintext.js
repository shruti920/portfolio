import site from "@/data/site";
import { featured, more } from "@/data/projects";
import journey from "@/data/journey";
import { tools } from "@/data/toolkit";

// Plain-text versions of the portfolio for AI agents and screeners.

export function resumeMarkdown() {
  const lines = [
    `# ${site.name}`,
    "",
    `${site.tagline}`,
    "",
    `- Email: ${site.contact.email}`,
    `- Phone: ${site.contact.phone}`,
    `- LinkedIn: ${site.links.linkedin}`,
    `- GitHub: ${site.links.github}`,
    `- Portfolio: ${site.url}`,
    `- Open to: internships in ${site.openTo.join(", ")}`,
    "",
    "## Education",
    `- ${site.education.degree}, ${site.education.school} (${site.education.years}). CGPA ${site.education.cgpa}/10.`,
    "",
    "## Projects",
  ];
  for (const p of featured) {
    lines.push("", `### ${p.title} (${p.kind}, ${p.status})`, p.oneLiner, "", `Role: ${p.role}`, "");
    for (const h of p.highlights) lines.push(`- ${h}`);
    lines.push("", `Stack: ${p.stack.join(", ")}`);
    if (p.live) lines.push(`Live: ${p.live}`);
    if (p.code) lines.push(`Code: ${p.code}`);
  }
  lines.push("", "### Smaller builds");
  for (const m of more) lines.push(`- ${m.title}: ${m.oneLiner} (${m.stack.join(", ")}) ${m.live}`);
  lines.push("", "## Experience and positions");
  for (const j of journey) lines.push(`- ${j.role}, ${j.org} (${j.dates}): ${j.line}`);
  lines.push("", "## Tools used in these projects", tools.map((t) => t.name).join(", "), "");
  return lines.join("\n");
}

export function llmsTxt() {
  return [
    `# ${site.name}`,
    "",
    `> ${site.intro}`,
    "",
    `Open to internships in ${site.openTo.join(", ")}. Contact: ${site.contact.email}, ${site.contact.phone}.`,
    "",
    "## Pages",
    `- [Full resume in Markdown](${site.url}/resume.md)`,
    `- [Resume PDF](${site.url}${site.links.resume})`,
    ...featured.map((p) => `- [${p.title} case study](${site.url}/projects/${p.slug}): ${p.oneLiner}`),
    "",
    "## Elsewhere",
    `- [GitHub](${site.links.github})`,
    `- [LinkedIn](${site.links.linkedin})`,
    "",
  ].join("\n");
}
