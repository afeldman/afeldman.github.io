import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const GITHUB_API = 'https://api.github.com';
const CACHE_TTL_MS = 60 * 60 * 1000;
const CACHE_FILE = path.join(process.cwd(), '.cache', 'github.json');

export interface RawRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

interface RawRelease {
  tag_name: string;
}

export interface RepoStats {
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  latestReleaseTag: string | null;
}

interface CacheEntry<T> {
  fetchedAt: number;
  data: T;
}

type Cache = Record<string, CacheEntry<unknown>>;

// Single in-memory cache object shared by every call in this build, loaded
// from disk once. Concurrent Promise.all() fetches all read/write the same
// object rather than racing separate readFile/writeFile round-trips.
let cachePromise: Promise<Cache> | null = null;

function loadCache(): Promise<Cache> {
  if (!cachePromise) {
    cachePromise = readFile(CACHE_FILE, 'utf-8')
      .then((raw) => JSON.parse(raw) as Cache)
      .catch(() => ({}));
  }
  return cachePromise;
}

// Writes are serialized through this queue so concurrent fetches never
// interleave separate writeFile calls to the same path.
let writeQueue: Promise<void> = Promise.resolve();

function persistCache(cache: Cache): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    try {
      await mkdir(path.dirname(CACHE_FILE), { recursive: true });
      await writeFile(CACHE_FILE, JSON.stringify(cache, null, 2));
    } catch {
      // Best effort — cache write failures must never break the build.
    }
  });
  return writeQueue;
}

async function cachedFetch<T>(key: string, url: string): Promise<T | null> {
  const cache = await loadCache();
  const entry = cache[key] as CacheEntry<T> | undefined;
  if (entry && Date.now() - entry.fetchedAt < CACHE_TTL_MS) {
    return entry.data;
  }

  try {
    const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) {
      console.warn(`[github] ${url} -> HTTP ${res.status}`);
      cache[key] = { fetchedAt: Date.now(), data: entry?.data ?? null };
      await persistCache(cache);
      return entry?.data ?? null;
    }
    const data = (await res.json()) as T;
    cache[key] = { fetchedAt: Date.now(), data };
    await persistCache(cache);
    return data;
  } catch (err) {
    console.warn(`[github] fetch failed for ${url}:`, err);
    return entry?.data ?? null;
  }
}

function parseOwnerRepo(url: string): { owner: string; repo: string } | null {
  const match = url.match(/github\.com\/([^/]+)\/([^/]+?)\/?$/);
  return match ? { owner: match[1], repo: match[2] } : null;
}

export async function getLatestRelease(owner: string, repo: string): Promise<string | null> {
  const data = await cachedFetch<RawRelease>(
    `release:${owner}/${repo}`,
    `${GITHUB_API}/repos/${owner}/${repo}/releases/latest`,
  );
  return data?.tag_name ?? null;
}

export async function getRepo(url: string): Promise<RepoStats | null> {
  const parsed = parseOwnerRepo(url);
  if (!parsed) return null;
  const { owner, repo } = parsed;

  const repoData = await cachedFetch<RawRepo>(`repo:${owner}/${repo}`, `${GITHUB_API}/repos/${owner}/${repo}`);
  if (!repoData) return null;

  const latestReleaseTag = await getLatestRelease(owner, repo);

  return {
    name: repoData.name,
    fullName: repoData.full_name,
    description: repoData.description,
    htmlUrl: repoData.html_url,
    homepage: repoData.homepage || null,
    stars: repoData.stargazers_count,
    forks: repoData.forks_count,
    language: repoData.language,
    updatedAt: repoData.updated_at,
    latestReleaseTag,
  };
}

export async function getUserRepos(username: string): Promise<RawRepo[] | null> {
  return cachedFetch<RawRepo[]>(
    `user-repos:${username}`,
    `${GITHUB_API}/users/${username}/repos?per_page=100&type=owner`,
  );
}
