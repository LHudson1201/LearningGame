// Players and progress are saved on this device only (localStorage), never on a server (ADR 0008,
// Option A). A player is a nickname, a grade and a robot avatar ({ style, color } codes), plus
// progress. A grown-up adds players on the account page; the child builds the robot.
import { START } from './adaptive.js';
import { CATEGORIES } from './content/index.js';
import { isValidRobot } from './robot.js';

export const KEY = 'cosmo-star-academy.v1';
export const STICKERS = ['🚀', '🪐', '🌙', '⭐', '☄️', '🛸', '🛰️', '🌍', '🔭', '🌌', '👩‍🚀', '👽', '🌞', '🌠', '🧑‍🚀', '🌕', '🪨', '🌈'];
export const STARS_PER_STICKER = 10;
const HISTORY = 40;

const blank = () => ({ v: 1, settings: { sound: true, speech: 'auto', music: false }, profiles: [], activeId: null });

export function createStore(storage = globalThis.localStorage) {
  let data = blank();
  try {
    const raw = storage && storage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.v === 1) data = { ...blank(), ...parsed, settings: { ...blank().settings, ...parsed.settings } };
    }
  } catch {
    data = blank();
  }
  const save = () => {
    try {
      storage && storage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* storage full or blocked: keep playing from memory */
    }
  };

  const api = {
    get data() { return data; },
    get settings() { return data.settings; },
    setSetting(k, v) { data.settings[k] = v; save(); },
    profiles: () => data.profiles,
    active: () => data.profiles.find((p) => p.id === data.activeId) || null,
    setActive(id) { data.activeId = id; save(); },
    /** Add a player. `robot` is null until the child builds one in kid mode. */
    addProfile({ name, grade, robot = null }) {
      const p = {
        id: `p${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`,
        name: String(name).trim().slice(0, 16), grade, robot: isValidRobot(robot) ? { style: robot.style, color: robot.color } : null,
        ratings: Object.fromEntries(CATEGORIES.map((c) => [c.id, START])),
        history: Object.fromEntries(CATEGORIES.map((c) => [c.id, []])),
        stats: Object.fromEntries(CATEGORIES.map((c) => [c.id, { answered: 0, firstTry: 0 }])),
        stars: 0, stickers: [], missions: 0, created: new Date().toISOString().slice(0, 10),
      };
      data.profiles.push(p);
      data.activeId = p.id;
      save();
      return p;
    },
    updateProfile(id, patch) {
      const p = data.profiles.find((x) => x.id === id);
      if (p) Object.assign(p, patch);
      save();
      return p;
    },
    /** Save the child's robot. Only the two codes are kept. */
    setRobot(id, robot) {
      const p = data.profiles.find((x) => x.id === id);
      if (!p || !isValidRobot(robot)) return;
      p.robot = { style: robot.style, color: robot.color };
      delete p.avatar; // older players had an emoji avatar
      save();
    },
    /** Change grade and restart the level ratings (the new grade's level 1 is a fresh start). */
    setGrade(id, grade) {
      const p = data.profiles.find((x) => x.id === id);
      if (!p) return;
      p.grade = grade;
      p.ratings = Object.fromEntries(CATEGORIES.map((c) => [c.id, START]));
      p.history = Object.fromEntries(CATEGORIES.map((c) => [c.id, []]));
      save();
    },
    /** Record one answer. Returns { newSticker } when a sticker was earned. */
    record(id, cat, { rating, firstTry, star }) {
      const p = data.profiles.find((x) => x.id === id);
      if (!p) return {};
      p.ratings[cat] = rating;
      p.history[cat] = [...(p.history[cat] || []), firstTry].slice(-HISTORY);
      const s = p.stats[cat] || (p.stats[cat] = { answered: 0, firstTry: 0 });
      s.answered += 1;
      if (firstTry) s.firstTry += 1;
      let newSticker = null;
      if (star) {
        p.stars += 1;
        if (p.stars % STARS_PER_STICKER === 0) {
          newSticker = STICKERS.find((x) => !p.stickers.includes(x)) || STICKERS[p.stickers.length % STICKERS.length];
          p.stickers.push(newSticker);
        }
      }
      save();
      return { newSticker };
    },
    missionDone(id) {
      const p = data.profiles.find((x) => x.id === id);
      if (p) { p.missions += 1; save(); }
    },
    deleteProfile(id) {
      data.profiles = data.profiles.filter((p) => p.id !== id);
      if (data.activeId === id) data.activeId = null;
      save();
    },
    deleteAll() {
      data = blank();
      try { storage && storage.removeItem(KEY); } catch { /* ignore */ }
    },
  };
  return api;
}
