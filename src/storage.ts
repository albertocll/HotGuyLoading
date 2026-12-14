import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { demoData } from './demo';

export type Provider = 'claude' | 'gemini';

export type Settings = {
  provider: Provider;
  claudeModel: string;
  geminiModel: string;
  kcalGoal: number;
  proteinGoal: number;
  margin: number;
  startKg: number;
  targetKg: number;
  shakerMl: number;
  waterGoalL: number;
  week: number;
};

// Modelos de Gemini fijados por versión (nada de alias -latest, que cambian sin avisar)
export const GEMINI_MODELS = [
  { id: 'gemini-3.5-flash-lite', label: 'Flash-Lite (gratis, recomendado)' },
  { id: 'gemini-3.8-flash', label: 'Flash (gratis, 20/día)' },
];

export const DEFAULT_SETTINGS: Settings = {
  provider: 'claude',
  claudeModel: 'claude-haiku-5-5',
  geminiModel: 'gemini-3.5-flash-lite',
  kcalGoal: 2400,
  proteinGoal: 165,
  margin: 10,
  startKg: 87.3,
  targetKg: 83,
  shakerMl: 700,
  waterGoalL: 3.5,
  week: 1,
};

export type Meal = { id: string; date: string; time: string; name: string; kcal: number; protein: number };
export type Weight = { date: string; kg: number };

export type Data = {
  settings: Settings;
  meals: Meal[];
  water: Record<string, number>;
  weights: Weight[];
  sets: Record<string, boolean>;
};

const KEY = 'hgl-data-v1';

export async function loadData(): Promise<Data> {
  const empty: Data = { settings: DEFAULT_SETTINGS, meals: [], water: {}, weights: [], sets: {} };
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return Platform.OS === 'web' ? demoData() : empty;
    const d = JSON.parse(raw);
    const settings: Settings = { ...DEFAULT_SETTINGS, ...(d.settings || {}) };
    // Quien tenía guardado un modelo antiguo (gemini-flash-latest) pasa al de por defecto
    if (!GEMINI_MODELS.some((m) => m.id === settings.geminiModel)) settings.geminiModel = DEFAULT_SETTINGS.geminiModel;
    return { ...empty, ...d, settings };
  } catch {
    return empty;
  }
}

export async function saveData(d: Data) {
  await AsyncStorage.setItem(KEY, JSON.stringify(d));
}

// En el móvil la clave va cifrada en SecureStore. En la demo web solo se queda en este navegador.
export const getKey = async (p: Provider) =>
  Platform.OS === 'web' ? window.localStorage.getItem('key_' + p) : SecureStore.getItemAsync('key_' + p);
export const setKey = async (p: Provider, v: string) =>
  Platform.OS === 'web' ? window.localStorage.setItem('key_' + p, v) : SecureStore.setItemAsync('key_' + p, v);

const pad = (n: number) => String(n).padStart(2, '0');
export const dayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const timeStr = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

export function weekAvg(weights: Weight[]): number | null {
  const from = new Date();
  from.setDate(from.getDate() - 6);
  const lim = dayStr(from);
  const last = weights.filter((w) => w.date >= lim);
  if (!last.length) return weights.length ? weights[weights.length - 1].kg : null;
  return last.reduce((s, w) => s + w.kg, 0) / last.length;
}

export function streak(meals: Meal[], goal: number): number {
  const byDay: Record<string, number> = {};
  meals.forEach((m) => (byDay[m.date] = (byDay[m.date] || 0) + m.kcal));
  const ok = (k?: number) => !!k && k <= goal;
  const d = new Date();
  let n = ok(byDay[dayStr(d)]) ? 1 : 0;
  for (;;) {
    d.setDate(d.getDate() - 1);
    if (!ok(byDay[dayStr(d)])) break;
    n++;
  }
  return n;
}
