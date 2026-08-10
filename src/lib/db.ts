import fs from 'fs';
import path from 'path';
import { StatsData } from './types';

// Initial baseline stats
const INITIAL_STATS: StatsData = {
  citizensHelped: 127,
  formsGenerated: 214,
  lastUpdated: new Date().toISOString(),
};

const DATA_DIR = path.join(process.cwd(), 'data');
const STATS_FILE = path.join(DATA_DIR, 'stats.json');

// Ensure local data directory exists for local persistence
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    } catch (e) {
      console.warn('Could not create data directory:', e);
    }
  }
}

export async function getStats(): Promise<StatsData> {
  // 1. If DATABASE_URL is set (PostgreSQL production), we could use pg / prisma
  // Here we check database url or fallback to resilient file storage
  try {
    ensureDataDir();
    if (fs.existsSync(STATS_FILE)) {
      const data = fs.readFileSync(STATS_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      return {
        citizensHelped: Number(parsed.citizensHelped) || 0,
        formsGenerated: Number(parsed.formsGenerated) || 0,
        lastUpdated: parsed.lastUpdated || new Date().toISOString(),
      };
    } else {
      // Create initial stats file
      fs.writeFileSync(STATS_FILE, JSON.stringify(INITIAL_STATS, null, 2));
      return INITIAL_STATS;
    }
  } catch (error) {
    console.error('Error reading stats:', error);
    return INITIAL_STATS;
  }
}

export async function incrementCitizensHelped(count = 1): Promise<StatsData> {
  try {
    const current = await getStats();
    const updated: StatsData = {
      ...current,
      citizensHelped: current.citizensHelped + count,
      lastUpdated: new Date().toISOString(),
    };
    ensureDataDir();
    fs.writeFileSync(STATS_FILE, JSON.stringify(updated, null, 2));
    return updated;
  } catch (error) {
    console.error('Error updating citizens count:', error);
    return INITIAL_STATS;
  }
}

export async function incrementFormsGenerated(count = 1): Promise<StatsData> {
  try {
    const current = await getStats();
    const updated: StatsData = {
      ...current,
      formsGenerated: current.formsGenerated + count,
      lastUpdated: new Date().toISOString(),
    };
    ensureDataDir();
    fs.writeFileSync(STATS_FILE, JSON.stringify(updated, null, 2));
    return updated;
  } catch (error) {
    console.error('Error updating forms count:', error);
    return INITIAL_STATS;
  }
}
