import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { C } from '../theme';
import { Data } from '../storage';
import { DAYS, DAY_KIND, setCount, workout } from '../plan';

type Props = { data: Data; update: (f: (d: Data) => Data) => void };

const todayIdx = () => {
  const d = new Date().getDay();
  return d >= 1 && d <= 5 ? d - 1 : 0;
};

export default function Entreno({ data, update }: Props) {
  const week = data.settings.week;
  const [day, setDay] = useState(todayIdx());
  const exs = workout(week, day);
  const block = Math.floor((week - 1) / 3) + 1;

  let total = 0;
  let done = 0;
  exs.forEach((e, i) => {
    const n = setCount(e.sets);
    total += n;
    for (let j = 0; j < n; j++) if (data.sets[`${week}-${day}-${i}-${j}`]) done++;
  });
  // La bici va por semana del plan: 3 sesiones, el día que toque
  const bikeKeys = [0, 1, 2].map((n) => `${week}-bici-${n}`);
  const bikes = bikeKeys.filter((k) => data.sets[k]).length;

  const toggle = (k: string) => update((d) => ({ ...d, sets: { ...d.sets, [k]: !d.sets[k] } }));
  const pickWeek = (w: number) => update((d) => ({ ...d, settings: { ...d.settings, week: w } }));

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Text style={st.muted}>Bloque {block} · {done} de {total} series</Text>
      <Text style={st.h1}>{DAYS[day]} · {DAY_KIND[day]}</Text>

      <View style={st.chips}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((w) => (
          <Pressable key={w} onPress={() => pickWeek(w)} style={[st.chip, w === week && st.chipOn]}>
            <Text style={[st.chipText, w === week && st.chipTextOn]}>{w}</Text>
          </Pressable>
        ))}
      </View>
      <View style={st.chips}>
        {['L', 'M', 'X', 'J', 'V'].map((n, i) => (
          <Pressable key={n} onPress={() => setDay(i)} style={[st.chip, i === day && st.chipOn]}>
            <Text style={[st.chipText, i === day && st.chipTextOn]}>{n}</Text>
          </Pressable>
        ))}
      </View>

      <View style={st.card}>
        {exs.map((e, i) => (
          <View key={i} style={st.ex}>
            <View style={{ flex: 1 }}>
              <Text style={st.exName}>{e.name}</Text>
              <Text style={st.small}>{[e.load, e.sets].filter(Boolean).join(' · ')}</Text>
            </View>
            <View style={st.dots}>
              {Array.from({ length: setCount(e.sets) }).map((_, j) => {
                const k = `${week}-${day}-${i}-${j}`;
                const on = !!data.sets[k];
                return (
                  <Pressable key={j} onPress={() => toggle(k)} style={st.hit} accessibilityLabel={`Serie ${j + 1}`}>
                    <View style={[st.dot, on && st.dotOn]} />
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </View>

      <View style={[st.card, st.between]}>
        <View style={{ flex: 1 }}>
          <Text style={st.bold}>Bici · 30 min</Text>
          <Text style={st.small}>{bikes} de 3 esta semana · 300 kcal</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {bikeKeys.map((k, n) => (
            <Pressable key={k} onPress={() => toggle(k)} hitSlop={6} accessibilityLabel={`Sesión de bici ${n + 1}`}>
              <View style={[st.dot, data.sets[k] && st.dotOn]} />
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 20, paddingBottom: 32, gap: 10 },
  h1: { color: C.text, fontSize: 24, fontWeight: '800' },
  muted: { color: C.muted, fontSize: 13 },
  small: { color: C.muted, fontSize: 12 },
  bold: { color: C.text, fontSize: 15, fontWeight: '700' },
  chips: { flexDirection: 'row', gap: 6 },
  chip: { flex: 1, height: 40, borderRadius: 10, borderWidth: 1, borderColor: C.border, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: C.text, borderColor: C.text },
  chipText: { color: C.text, fontWeight: '700' },
  chipTextOn: { color: C.bg },
  card: { backgroundColor: C.card, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 4 },
  ex: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: C.line, gap: 6 },
  exName: { color: C.text, fontSize: 14, fontWeight: '600' },
  dots: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: 176 },
  hit: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: C.off },
  dotOn: { backgroundColor: C.accent, borderColor: C.accent },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 },
});
