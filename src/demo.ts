import type { Data } from './storage';
import { DEFAULT_SETTINGS, dayStr } from './storage';

// Datos de ejemplo para la demo web: solo se cargan en el navegador y si no hay nada guardado
export function demoData(): Data {
  const day = (back: number) => {
    const d = new Date();
    d.setDate(d.getDate() - back);
    return dayStr(d);
  };
  const kgs = [86.9, 86.7, 86.8, 86.5, 86.4, 86.5, 86.1];
  const weights = kgs.map((kg, i) => ({ date: day(6 - i), kg }));

  const meals = [];
  const past: [string, number, number][] = [
    ['Pollo con arroz y brócoli', 980, 72],
    ['Tortilla de patatas con ensalada', 1050, 48],
    ['Lentejas con chorizo', 1120, 55],
    ['Salmón con patata asada', 1010, 61],
    ['Pasta boloñesa', 1130, 58],
  ];
  for (let b = 5; b >= 1; b--) {
    const [name, kcal, protein] = past[b - 1];
    meals.push({ id: `d${b}a`, date: day(b), time: '14:10', name, kcal, protein });
    meals.push({ id: `d${b}b`, date: day(b), time: '21:30', name: 'Batido de proteína y avena', kcal: 640, protein: 52 });
  }
  meals.push({ id: 'h1', date: day(0), time: '14:05', name: 'Pollo al curry con arroz basmati', kcal: 1040, protein: 68 });
  meals.push({ id: 'h2', date: day(0), time: '18:20', name: 'Yogur griego con plátano', kcal: 290, protein: 21 });

  const sets: Record<string, boolean> = {};
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) sets[`6-0-${i}-${j}`] = true;
  sets['6-0-4-0'] = true;
  sets['6-0-cardio'] = true;

  return {
    settings: { ...DEFAULT_SETTINGS, provider: 'gemini', week: 6 },
    meals,
    water: { [day(0)]: 3 },
    weights,
    sets,
  };
}

// Análisis de ejemplo para quien abre la demo sin clave de API
export const demoFoods = [
  { name: 'Arroz blanco cocido', grams: 200, kcal100: 130, protein100: 2.7 },
  { name: 'Pechuga de pollo a la plancha', grams: 180, kcal100: 165, protein100: 31 },
  { name: 'Salsa de curry', grams: 40, kcal100: 120, protein100: 1.5 },
  { name: 'Brócoli al vapor', grams: 100, kcal100: 35, protein100: 2.8 },
  { name: 'Aceite de oliva', grams: 10, kcal100: 884, protein100: 0 },
];
