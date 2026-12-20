import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const projectsDir = path.join(root, "content", "projects");
const projectsOutDir = path.join(root, "public", "og", "projects");
const siteOutFile = path.join(root, "public", "og", "site.png");

const font = fs
  .readFileSync(path.join(root, "assets", "fonts", "NotoSans-Regular.ttf"))
  .toString("base64");

const fontFace = `@font-face { font-family: "Noto Sans"; src: url("data:font/ttf;base64,${font}"); }`;

const WIDTH = 1200;
const HEIGHT = 630;

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapText(text, maxChars, maxLines) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let current = "";

  for (let index = 0; index < words.length; index++) {
    const word = words[index];
    const next = current ? `${current} ${word}` : word;

    if (next.length <= maxChars || !current) {
      current = next;
      continue;
    }

    lines.push(current);
    current = word;

    if (lines.length === maxLines) {
      break;
    }
  }

  if (lines.length < maxLines && current) {
    lines.push(current);
    current = "";
  }

  const usedWords = lines.join(" ").split(/\s+/).length;
  if (usedWords < words.length && lines.length > 0) {
    const last = lines.length - 1;
    lines[last] = `${lines[last].replace(/[\s,.;:–-]+$/, "")}…`;
  }

  return lines.slice(0, maxLines);
}

function background() {
  return `
    <defs>
      <style>${fontFace}</style>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#111827" />
        <stop offset="55%" stop-color="#1f2937" />
        <stop offset="100%" stop-color="#312e81" />
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#818cf8" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#818cf8" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)" />
    <circle cx="1040" cy="90" r="280" fill="url(#glow)" />
    <circle cx="120" cy="600" r="300" fill="#ec4899" opacity="0.08" />
  `;
}

function text(value, x, y, options = {}) {
  const {
    size = 24,
    fill = "#f9fafb",
    anchor = "start",
    opacity = 1,
    spacing = 0,
  } = options;

  return `<text x="${x}" y="${y}" font-family="Noto Sans" font-size="${size}" fill="${fill}" text-anchor="${anchor}" opacity="${opacity}" letter-spacing="${spacing}">${escapeXml(value)}</text>`;
}

function projectSvg(project) {
  const titleLines = wrapText(project.title, 30, 2);
  const summaryLines = wrapText(project.summary, 72, 2);
  const tags = (project.tags || []).slice(0, 3);

  const pillHeight = 38;
  const pillGap = 12;
  let pillX = 64;
  let pills = "";
  for (const tag of tags) {
    const pillWidth = Math.round(tag.length * 11 + 36);
    pills += `<rect x="${pillX}" y="140" rx="${pillHeight / 2}" ry="${pillHeight / 2}" width="${pillWidth}" height="${pillHeight}" fill="none" stroke="#c7d2fe" stroke-opacity="0.45" />`;
    pills += text(tag, pillX + pillWidth / 2, 165, {
      size: 18,
      fill: "#c7d2fe",
      anchor: "middle",
    });
    pillX += pillWidth + pillGap;
  }

  const titleStart = 270;
  const titleLineHeight = 74;
  const titleMarkup = titleLines
    .map((line, index) =>
      text(line, 64, titleStart + index * titleLineHeight, {
        size: 64,
        fill: "#f9fafb",
        spacing: -1,
      })
    )
    .join("");

  const summaryStart = titleStart + titleLines.length * titleLineHeight + 26;
  const summaryMarkup = summaryLines
    .map((line, index) =>
      text(line, 64, summaryStart + index * 40, {
        size: 27,
        fill: "#d1d5db",
      })
    )
    .join("");

  return `<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
    ${background()}
    ${text("Abdelrahman Abass", 64, 82, { size: 26, fill: "#f9fafb" })}
    ${text("Full-Stack Engineer", 1136, 82, {
      size: 24,
      fill: "#c7d2fe",
      anchor: "end",
    })}
    ${pills}
    ${titleMarkup}
    ${summaryMarkup}
    ${text(`${project.role} · ${project.year}`, 64, 580, {
      size: 22,
      fill: "#9ca3af",
    })}
    ${text(project.stack.slice(0, 3).join("  /  "), 1136, 580, {
      size: 22,
      fill: "#9ca3af",
      anchor: "end",
    })}
  </svg>`;
}

function siteSvg() {
  return `<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
    ${background()}
    ${text("Abdelrahman Abass", 64, 230, {
      size: 86,
      fill: "#f9fafb",
      spacing: -2,
    })}
    ${text("Full-Stack Engineer", 64, 310, {
      size: 42,
      fill: "#c7d2fe",
    })}
    ${text("Multi-tenant SaaS · Async pipelines · Real-time · AI", 64, 390, {
      size: 25,
      fill: "#d1d5db",
    })}
    ${text("Open to relocation and remote", 64, 560, {
      size: 24,
      fill: "#9ca3af",
    })}
    ${text("Next.js · TypeScript · PostgreSQL · GCP", 1136, 560, {
      size: 24,
      fill: "#9ca3af",
      anchor: "end",
    })}
  </svg>`;
}

async function render(svg, destination) {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  await sharp(Buffer.from(svg)).png().toFile(destination);
}

const projectFiles = fs
  .readdirSync(projectsDir)
  .filter((file) => file.endsWith(".json"));

for (const file of projectFiles) {
  const project = JSON.parse(
    fs.readFileSync(path.join(projectsDir, file), "utf8")
  );
  await render(
    projectSvg(project),
    path.join(projectsOutDir, `${project.slug}.png`)
  );
  console.log(`og image: ${project.slug}`);
}

await render(siteSvg(), siteOutFile);
console.log("og image: site");
