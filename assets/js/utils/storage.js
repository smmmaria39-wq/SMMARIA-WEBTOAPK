import {CONFIG} from "../config.js";
export const storage = {
  get(key, fallback=null) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  remove(key) { localStorage.removeItem(key); },
  projects() { return this.get(CONFIG.PROJECTS_KEY, []); },
  saveProjects(value) { this.set(CONFIG.PROJECTS_KEY, value); },
  builds() { return this.get(CONFIG.BUILDS_KEY, []); },
  saveBuilds(value) { this.set(CONFIG.BUILDS_KEY, value); }
};
