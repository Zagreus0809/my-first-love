import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

async function saveGitHubFile(path: string, contentBase64: string, message: string) {
  const owner = process.env.GITHUB_OWNER;
  const repo = process.env.GITHUB_REPO;
  const token = process.env.GITHUB_TOKEN;
  if (!owner || !repo || !token) throw new Error("GitHub connection is not configured. Add GITHUB_OWNER, GITHUB_REPO, and GITHUB_TOKEN in Vercel environment variables.");
  const api = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  const current = await fetch(api, { headers, cache: "no-store" });
  let sha: string | undefined;
  if (current.ok) { const existing = await current.json(); sha = existing.sha; }
  else if (current.status !== 404) throw new Error(`GitHub could not check ${path}.`);
  const response = await fetch(api, {
    method: "PUT", headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ message, content: contentBase64, branch: "main", ...(sha ? { sha } : {}) })
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    throw new Error(detail.message || `GitHub could not save ${path}.`);
  }
}

export async function POST(request: NextRequest) {
  try {
    const expected = process.env.ADMIN_PASSWORD;
    const supplied = request.headers.get("x-admin-password");
    if (!expected || !supplied || supplied !== expected) return NextResponse.json({ error: "Incorrect editor password or password not configured." }, { status: 401 });
    const body = await request.json();
    const content = body.content;
    if (!content || !Array.isArray(content.timeline) || !Array.isArray(content.letterParagraphs)) {
      return NextResponse.json({ error: "The content format is invalid." }, { status: 400 });
    }
    for (let i = 0; i < content.timeline.length; i++) {
      const src = content.timeline[i]?.photo?.src;
      if (typeof src === "string" && src.startsWith("data:image/")) {
        const match = src.match(/^data:(image\/(?:jpeg|png|webp|gif));base64,(.+)$/);
        if (!match) return NextResponse.json({ error: "Please upload JPG, PNG, WEBP, or GIF photos." }, { status: 400 });
        const ext = ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" } as Record<string,string>)[match[1]];
        const bytes = Buffer.from(match[2], "base64");
        if (bytes.length > 3 * 1024 * 1024) return NextResponse.json({ error: "Each photo must be smaller than 3 MB." }, { status: 400 });
        const imagePath = `public/uploads/memory-${i}.${ext}`;
        await saveGitHubFile(imagePath, bytes.toString("base64"), "Update a story photo");
        content.timeline[i].photo.src = `/uploads/memory-${i}.${ext}`;
      }
    }
    const json = Buffer.from(JSON.stringify(content, null, 2), "utf8").toString("base64");
    await saveGitHubFile("public/content/site-content.json", json, "Update My First Love content");
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Publish failed." }, { status: 500 });
  }
}
