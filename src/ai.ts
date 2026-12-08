import { Settings } from './storage';

export type Food = { name: string; grams: number; kcal100: number; protein100: number };
export type Analysis = { dish: string; foods: Food[] };

const PROMPT = `Analiza la foto de este plato de comida.
Identifica cada alimento por separado y estima los gramos de la ración que se ve.
Si dudas entre dos cantidades, elige siempre la mayor.
Cuenta el aceite, la mantequilla y las salsas aunque apenas se vean.
Responde SOLO con JSON, sin texto antes ni después, con esta forma exacta:
{"plato":"nombre corto del plato","alimentos":[{"nombre":"arroz blanco cocido","gramos":200,"kcal_100g":130,"proteina_100g":2.7}]}
Si en la foto no hay comida, responde {"plato":"","alimentos":[]}.`;

const TEXT_PROMPT = `El usuario te cuenta lo que ha comido, sin foto.
Separa cada alimento y estima los gramos de una ración normal tirando a generosa.
Si dice una cantidad, úsala. Si dudas entre dos cantidades, elige siempre la mayor.
Cuenta el aceite, la mantequilla y las salsas aunque no los nombre si el plato suele llevarlos.
Responde SOLO con JSON, sin texto antes ni después, con esta forma exacta:
{"plato":"nombre corto del plato","alimentos":[{"nombre":"arroz blanco cocido","gramos":200,"kcal_100g":130,"proteina_100g":2.7}]}`;

// Si el usuario dice qué es el plato, se añade como pista al prompt. Sin foto, solo cuenta el texto.
const prompt = (hint?: string, hasImage = true) =>
  !hasImage
    ? `${TEXT_PROMPT}\nLo que ha comido: "${(hint || '').trim()}"`
    :
  hint?.trim()
    ? `${PROMPT}\nEl usuario dice que en la foto hay: "${hint.trim()}". Fíate de lo que dice para saber qué alimentos son y usa la foto para estimar los gramos.`
    : PROMPT;

function parse(text: string): Analysis {
  const a = text.indexOf('{');
  const b = text.lastIndexOf('}');
  if (a < 0 || b < 0) throw new Error('La IA no devolvió datos legibles.');
  const j = JSON.parse(text.slice(a, b + 1));
  const foods: Food[] = (j.alimentos || []).map((f: any) => ({
    name: String(f.nombre || 'Alimento'),
    grams: Math.max(0, Math.round(Number(f.gramos) || 0)),
    kcal100: Number(f.kcal_100g) || 0,
    protein100: Number(f.proteina_100g) || 0,
  }));
  if (!foods.length) throw new Error('No he encontrado comida en la foto.');
  return { dish: String(j.plato || 'Comida'), foods };
}

async function claude(b64: string, s: Settings, key: string, hint?: string) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      // necesaria para llamar a la API desde la demo web
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: s.claudeModel,
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: [
            ...(b64 ? [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: b64 } }] : []),
            { type: 'text', text: prompt(hint, !!b64) },
          ],
        },
      ],
    }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j?.error?.message || `Error ${r.status} de Claude`);
  const t = (j.content || []).find((c: any) => c.type === 'text');
  return parse(t?.text || '');
}

async function gemini(b64: string, s: Settings, key: string, hint?: string) {
  const contents = [{ parts: [...(b64 ? [{ inline_data: { mime_type: 'image/jpeg', data: b64 } }] : []), { text: prompt(hint, !!b64) }] }];
  const call = (fast: boolean) =>
    fetch(`https://generativelanguage.googleapis.com/v1beta/models/${s.geminiModel}:generateContent`, {
      method: 'POST',
      headers: { 'x-goog-api-key': key, 'content-type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          responseMimeType: 'application/json',
          // Los Flash nuevos "piensan" a nivel medio por defecto; para un plato basta con poco
          ...(fast ? { thinkingConfig: { thinkingLevel: 'LOW' } } : {}),
        },
      }),
    });
  let r = await call(true);
  let j = await r.json();
  // Si el modelo no acepta ese ajuste, se repite sin él
  if (r.status === 400 && /think/i.test(j?.error?.message || '')) {
    r = await call(false);
    j = await r.json();
  }
  if (!r.ok) throw new Error(j?.error?.message || `Error ${r.status} de Gemini`);
  const parts = j?.candidates?.[0]?.content?.parts || [];
  const out = parts.filter((p: any) => p.text && !p.thought).map((p: any) => p.text).join('');
  return parse(out);
}

export function analyze(b64: string, s: Settings, key: string, hint?: string): Promise<Analysis> {
  return s.provider === 'gemini' ? gemini(b64, s, key, hint) : claude(b64, s, key, hint);
}
