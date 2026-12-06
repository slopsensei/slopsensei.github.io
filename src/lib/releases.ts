import { site, fallbackRelease } from '../site';

export type Asset = { name: string; url: string; size: number };
export type Release = { tag: string; version: string; name: string; date: string; body: string; url: string; assets: Asset[] };

let cache: Promise<Release[]> | undefined;

/** Releases from GitHub, newest first (for the download page). Read once per build; empty if GitHub can't be reached. */
export function getReleases(): Promise<Release[]> {
  cache ??= (async () => {
    try {
      const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'slop-sensei-site' };
      if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
      const res = await fetch(`https://api.github.com/repos/${site.repo}/releases?per_page=50`, { headers });
      if (!res.ok) throw new Error(`GitHub ${res.status}`);
      const data = (await res.json()) as any[];
      return data.filter((r) => !r.draft && !r.prerelease).map((r) => ({
        tag: r.tag_name,
        version: String(r.tag_name).replace(/^v/, ''),
        name: r.name || r.tag_name,
        date: String(r.published_at).slice(0, 10),
        body: r.body || '',
        url: r.html_url,
        assets: (r.assets || []).map((a: any) => ({ name: a.name, url: a.browser_download_url, size: a.size })),
      }));
    } catch (e) {
      console.warn(`[releases] using the fallback release: ${(e as Error).message}`);
      return [];
    }
  })();
  return cache;
}

/** What the download page needs: version and the JetBrains zip. */
export async function getLatest() {
  const latest = (await getReleases())[0];
  const zip = latest?.assets.find((a) => /jetbrains.*\.zip$/.test(a.name));
  return {
    version: latest?.version ?? fallbackRelease.version,
    date: latest?.date ?? fallbackRelease.date,
    jetbrainsZip: zip ?? fallbackRelease.jetbrainsZip,
  };
}

export const kb = (bytes: number) => `${Math.round(bytes / 1000)} KB`;
