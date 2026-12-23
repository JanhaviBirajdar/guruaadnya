import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_STORIES, DEFAULT_TRUST_DATA } from './defaults.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORE_PATH = path.join(__dirname, 'dev-store.json');

const EMPTY_STORE = {
  trust: DEFAULT_TRUST_DATA,
  stories: DEFAULT_STORIES,
  volunteers: [],
  reports: [],
  adoptions: [],
  contacts: [],
  donations: [],
};

async function readStore() {
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    return { ...EMPTY_STORE, ...JSON.parse(raw) };
  } catch {
    await writeStore(EMPTY_STORE);
    return structuredClone(EMPTY_STORE);
  }
}

async function writeStore(data) {
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export async function getLocalTrust() {
  const store = await readStore();
  return store.trust;
}

export async function getLocalStories(category) {
  const store = await readStore();
  if (!category || category === 'All') return store.stories;
  return store.stories.filter((s) => s.category === category);
}

export async function appendLocalSubmission(bucket, payload) {
  const store = await readStore();
  const entry = {
    _id: `${bucket}_${Date.now()}`,
    ...payload,
    createdAt: new Date().toISOString(),
  };
  store[bucket] = [entry, ...(store[bucket] || [])];
  await writeStore(store);
  return entry;
}

export async function listLocalSubmissions(bucket) {
  const store = await readStore();
  return store[bucket] || [];
}
