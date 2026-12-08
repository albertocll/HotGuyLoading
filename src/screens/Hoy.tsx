import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { C, fmt } from '../theme';
import { aviso } from '../aviso';
import { Data, dayStr, streak, weekAvg } from '../storage';

type Props = { data: Data; update: (f: (d: Data) => Data) => void; onPhoto: (text: string) => void; onText: (text: string) => void };

export default function Hoy({ data, update, onPhoto, onText }: Props) {
  const [meal, setMeal] = useState('');
  const s = data.settings;
  const today = dayStr();
  const meals = data.meals.filter((m) => m.date === today);
  const kcal = meals.reduce((a, m) => a + m.kcal, 0);
  const prot = meals.reduce((a, m) => a + m.protein, 0);
  const avg = weekAvg(data.weights);
  const current = avg ?? s.startKg;
  const span = s.startKg - s.targetKg;
  const progress = span > 0 ? Math.min(1, Math.max(0, (s.startKg - current) / span)) : 0;
  const left = Math.max(0, current - s.targetKg);
  const racha = streak(data.meals, s.kcalGoal);
  const water = data.water[today] || 0;
  const todayWeight = data.weights.find((w) => w.date === today);
  const [kgText, setKgText] = useState('');

  const date = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

  const tapShaker = (n: number) =>
    update((d) => ({ ...d, water: { ...d.water, [today]: n === water ? n - 1 : n } }));

  const saveWeight = () => {
    const v = parseFloat(kgText.replace(',', '.'));
    if (!(v > 30 && v < 250)) return aviso('Peso no válido', 'Escribe el peso en kilos, por ejemplo 85,7.');
    update((d) => ({ ...d, weights: [...d.weights.filter((w) => w.date !== today), { date: today, kg: v }].sort((a, b) => a.date.localeCompare(b.date)) }));
    setKgText('');
  };

  const removeMeal = (id: string, name: string) =>
    aviso('Borrar comida', `¿Borro "${name}"?`, [
      { text: 'No' },
      { text: 'Borrar', style: 'destructive', onPress: () => update((d) => ({ ...d, meals: d.meals.filter((m) => m.id !== id) })) },
    ]);

  const litres = (water * s.shakerMl) / 1000;

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <View style={st.brandRow}>
        <Text style={st.brand}>HOT GUY LOADING</Text>
        <View style={st.brandTrack}><View style={[st.brandFill, { width: `${progress * 100}%` }]} /></View>
        <Text style={st.brandPct}>{Math.round(progress * 100)} %</Text>
      </View>
      <Text style={st.h1}>Buenas, Alberto</Text>
      <Text style={st.muted}>{date.charAt(0).toUpperCase() + date.slice(1)}</Text>

      <View style={st.row}>
        <View style={[st.card, st.half]}>
          <Text style={st.big}>{fmt(left, 1)} kg</Text>
          <Text style={st.small}>para los {fmt(s.targetKg)} · media {fmt(current, 1)}</Text>
        </View>
        <View style={[st.card, st.half]}>
          <Text style={[st.big, { color: C.accent }]}>{racha} {racha === 1 ? 'día' : 'días'}</Text>
          <Text style={st.small}>de racha cumpliendo</Text>
        </View>
      </View>

      <View style={st.card}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
          <Text style={st.huge}>{fmt(kcal)}</Text>
          <Text style={st.muted}>de {fmt(s.kcalGoal)} kcal</Text>
        </View>
        <View style={st.track}><View style={[st.fill, { width: `${Math.min(100, (kcal / s.kcalGoal) * 100)}%` }]} /></View>
        <Text style={st.muted}>
          {kcal <= s.kcalGoal ? `Te quedan ${fmt(s.kcalGoal - kcal)} kcal` : `Te has pasado ${fmt(kcal - s.kcalGoal)} kcal`}
        </Text>
        <View style={st.sep} />
        <View style={st.between}>
          <Text style={st.bold}>Proteína</Text>
          <Text style={st.text}>{fmt(prot)} de {fmt(s.proteinGoal)} g</Text>
        </View>
        <View style={[st.track, { height: 8 }]}>
          <View style={[st.fill, { backgroundColor: C.text, width: `${Math.min(100, (prot / s.proteinGoal) * 100)}%` }]} />
        </View>
      </View>

      <View style={[st.card, { gap: 10 }]}>
        <Text style={st.bold}>¿Qué has comido?</Text>
        <TextInput
          value={meal}
          onChangeText={setMeal}
          placeholder="Ej.: lentejas con chorizo y un trozo de pan"
          placeholderTextColor={C.off}
          style={st.mealInput}
          multiline
        />
        <Text style={st.small}>Opcional con foto: la IA lo usa como pista. Sin foto, analiza solo el texto.</Text>
      </View>
      <Pressable style={st.cta} onPress={() => { onPhoto(meal); setMeal(''); }}>
        <Text style={st.ctaText}>Hacer foto al plato</Text>
      </Pressable>
      <Pressable
        style={[st.ghostBtn, !meal.trim() && { opacity: 0.4 }]}
        disabled={!meal.trim()}
        onPress={() => { onText(meal); setMeal(''); }}
      >
        <Text style={st.bold}>Analizar solo con el texto</Text>
      </Pressable>

      <View style={[st.card, st.between, { paddingVertical: 8 }]}>
        <View>
          <Text style={st.bold}>Agua</Text>
          <Text style={st.small}>{fmt(litres, 1)} de {fmt(s.waterGoalL, 1)} L</Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable key={n} onPress={() => tapShaker(n)} style={st.shakerHit} accessibilityLabel={`Shaker ${n}`}>
              <View style={[st.shaker, n <= water && st.shakerOn]} />
            </Pressable>
          ))}
        </View>
      </View>

      <View style={st.card}>
        {todayWeight ? (
          <View style={st.between}>
            <Text style={st.bold}>Peso de hoy</Text>
            <Text style={st.text}>{fmt(todayWeight.kg, 1)} kg</Text>
          </View>
        ) : (
          <View style={{ gap: 8 }}>
            <Text style={st.bold}>Peso de hoy</Text>
            <Text style={st.small}>En ayunas y después del baño.</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TextInput
                value={kgText}
                onChangeText={setKgText}
                placeholder="85,7"
                placeholderTextColor={C.off}
                keyboardType="decimal-pad"
                style={st.input}
              />
              <Pressable style={st.smallBtn} onPress={saveWeight}><Text style={st.smallBtnText}>Guardar</Text></Pressable>
            </View>
          </View>
        )}
      </View>

      <Text style={[st.bold, { marginTop: 4 }]}>Comidas de hoy</Text>
      {meals.length === 0 && (
        <View style={st.empty}><Text style={st.muted}>Todavía nada. Hazle una foto a tu primer plato.</Text></View>
      )}
      {meals.map((m) => (
        <Pressable key={m.id} onLongPress={() => removeMeal(m.id, m.name)} style={[st.card, st.between]}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={st.small}>{m.time}</Text>
            <Text style={st.text}>{m.name}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={st.bold}>{fmt(m.kcal)} kcal</Text>
            <Text style={st.small}>{fmt(m.protein)} g prot.</Text>
          </View>
        </Pressable>
      ))}
      {meals.length > 0 && <Text style={st.small}>Mantén pulsada una comida para borrarla.</Text>}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 20, paddingBottom: 32, gap: 12 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brand: { color: C.accent, fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  brandTrack: { flex: 1, height: 4, backgroundColor: C.line, borderRadius: 2, overflow: 'hidden' },
  brandFill: { height: '100%', backgroundColor: C.accent },
  brandPct: { color: C.accent, fontSize: 12, fontWeight: '700' },
  h1: { color: C.text, fontSize: 30, fontWeight: '800', marginTop: 2 },
  row: { flexDirection: 'row', gap: 10 },
  half: { flex: 1, gap: 2 },
  card: { backgroundColor: C.card, borderRadius: 16, padding: 16, gap: 10 },
  big: { color: C.text, fontSize: 24, fontWeight: '800' },
  huge: { color: C.text, fontSize: 44, fontWeight: '800' },
  text: { color: C.text, fontSize: 15 },
  bold: { color: C.text, fontSize: 15, fontWeight: '700' },
  muted: { color: C.muted, fontSize: 14 },
  small: { color: C.muted, fontSize: 12 },
  track: { height: 10, backgroundColor: C.line, borderRadius: 6, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: C.accent, borderRadius: 6 },
  sep: { height: 1, backgroundColor: C.line },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mealInput: { minHeight: 52, borderRadius: 12, borderWidth: 1, borderColor: C.border, backgroundColor: C.bg, color: C.text, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, textAlignVertical: 'top' },
  ghostBtn: { height: 50, borderRadius: 16, borderWidth: 1.5, borderColor: C.off, alignItems: 'center', justifyContent: 'center' },
  cta: { height: 56, borderRadius: 16, backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: C.onAccent, fontSize: 16, fontWeight: '800' },
  shakerHit: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  shaker: { width: 18, height: 26, borderRadius: 4, borderWidth: 2, borderColor: C.off },
  shakerOn: { backgroundColor: C.accent, borderColor: C.accent },
  input: { flex: 1, height: 48, borderRadius: 12, borderWidth: 1, borderColor: C.border, color: C.text, paddingHorizontal: 14, fontSize: 16 },
  smallBtn: { height: 48, paddingHorizontal: 18, borderRadius: 12, backgroundColor: C.accent, justifyContent: 'center' },
  smallBtnText: { color: C.onAccent, fontWeight: '800' },
  empty: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: C.off, borderRadius: 16, padding: 16 },
});
