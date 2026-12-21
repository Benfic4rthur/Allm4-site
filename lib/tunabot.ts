const repo = "Benfic4rthur/tunabot";
export const repository = "https://github.com/" + repo;
export const latest = repository + "/releases/latest";
export const api = "https://api.github.com/repos/" + repo + "/releases/latest";

export function installer(release: unknown): string {
  if (!release || typeof release !== "object") return latest;
  const {draft, prerelease, tag_name: tag, assets} = release as Record<string, unknown>;
  if (draft !== false || prerelease !== false || typeof tag !== "string" ||
      !/^v?\d+(?:\.\d+){1,3}$/.test(tag) || !Array.isArray(assets)) return latest;
  const matches = assets.filter(a => typeof a?.name === "string" &&
    /^(?:TunaBot|ReactBot)-Setup-\d+(?:\.\d+){1,3}-x64\.exe$/.test(a.name) &&
    a.browser_download_url === repository + "/releases/download/" + tag + "/" + a.name &&
    (!a.state || a.state === "uploaded"));
  const renamed = matches.filter(a => a.name.startsWith("TunaBot-"));
  const candidates = renamed.length ? renamed : matches;
  return candidates.length === 1 ? candidates[0].browser_download_url : latest;
}

export function releaseTag(release: unknown): string | null {
  if (!release || typeof release !== "object") return null;
  const { draft, prerelease, tag_name: tag } = release as Record<string, unknown>;
  if (draft !== false || prerelease !== false || typeof tag !== "string") return null;
  return /^v?\d+(?:\.\d+){1,3}$/.test(tag) ? (tag.startsWith("v") ? tag : "v" + tag) : null;
}
