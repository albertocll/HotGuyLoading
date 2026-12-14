import { useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { C, fmt } from '../theme';
import { Food } from '../ai';

export type Shot = { uri: string; status: 'loading' | 'done' | 'error'; dish?: string; foods?: Food[]; error?: string; note?: string };
type Props = { shot: Shot; margin: number; onSave: (name: string, kcal: number, protein: number) => void; onRetake: () => void; onBack: () => void; onHint: (hint: string) => void };

export default function Analisis({ shot, margin, onSave, onRetake, onBack, onHint }: Props) {
  const [grams, setGrams] = useState<number[] | null>(null);
  const [hint, setHint] = useState('');
  const sendHint = () => hint.trim() && onHint(hint.trim());
  const foods = shot.foods || [];
  const g = grams ?? foods.map((f) => f.grams);
  const k = 1 + margin / 100;
  const rows = foods.map((f, i) => ({
    ...f,
    g: g[i],
    kcal: Math.round((f.kcal100 * g[i] * k) / 100),
    prot: (f.protein100 * g[i]) / 100,
    step: /aceite|mantequilla|salsa|mayonesa/i.test(f.name) ? 5 : 10,
  }));
  const total = rows.reduce((a, r) => a + r.kcal, 0);
  const prot = Math.round(rows.reduce((a, r) => a + r.prot, 0));
  const change = (i: number, d: number) => {
    const n = [...g];
    n[i] = Math.max(0, n[i] + d);
    setGrams(n);
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Pressable onPress={onBack} style={st.back}><Text style={st.muted}>‹ Hoy</Text></Pressable>
      {shot.uri ? (
        <>
          <Image source={{ uri: shot.uri }} style={st.photo} />
          <Text style={st.small}>La foto se borra al guardar. Solo queda el resultado.</Text>
        </>
      ) : (
        <Text style={st.small}>Análisis a partir de lo que has escrito, sin foto.</Text>
      )}

      {shot.status === 'loading' && (
        <View style={st.center}>
          <ActivityIndicator color={C.accent} size="large" />
          <Text style={st.muted}>{shot.uri ? 'Mirando qué hay en el plato…' : 'Calculando lo que has comido…'}</Text>
        </View>
      )}

      {shot.status === 'error' && (
        <View style={[st.card, { gap: 8 }]}>
          <Text style={st.bold}>No he podido analizarla</Text>
          <Text style={st.muted}>{shot.error}</Text>
        </View>
      )}

      {shot.status === 'done' && (
        <>
          <Text style={st.h1}>{shot.dish}</Text>
          {!!shot.note && <Text style={st.small}>{shot.note}</Text>}
          <View style={[st.card, { paddingVertical: 4 }]}>
            {rows.map((r, i) => (
              <View key={i} style={st.item}>
                <View style={{ flex: 1 }}>
                  <Text style={st.text}>{r.name}</Text>
                  <Text style={st.small}>{fmt(r.kcal)} kcal · {fmt(r.prot)} g prot.</Text>
                </View>
                <Pressable style={st.step} onPress={() => change(i, -r.step)} accessibilityLabel="Menos gramos"><Text style={st.stepText}>−</Text></Pressable>
                <Text style={st.grams}>{r.g} g</Text>
                <Pressable style={st.step} onPress={() => change(i, r.step)} accessibilityLabel="Más gramos"><Text style={st.stepText}>+</Text></Pressable>
              </View>
            ))}
            <View style={st.total}>
              <Text style={st.bold}>Total</Text>
              <Text style={st.totalNum}>{fmt(total)} kcal</Text>
            </View>
          </View>
          <Text style={st.small}>Incluye un {margin} % de margen hacia arriba. Toca − o + si una ración no cuadra.</Text>
          <Pressable style={st.cta} onPress={() => onSave(shot.dish || 'Comida', total, prot)}>
            <Text style={st.ctaText}>Guardar comida</Text>
          </Pressable>
        </>
      )}

      {shot.status !== 'loading' && (
        <View style={[st.card, { gap: 10 }]}>
          <Text style={st.bold}>{shot.status === 'error' ? 'Dile qué hay en el plato' : '¿No es eso? Dile qué es'}</Text>
          <TextInput
            value={hint}
            onChangeText={setHint}
            placeholder="Ej.: tortilla de patatas con pimientos"
            placeholderTextColor={C.off}
            style={st.input}
            returnKeyType="send"
            onSubmitEditing={sendHint}
          />
          <Pressable style={[st.ghost, !hint.trim() && { opacity: 0.4 }]} onPress={sendHint} disabled={!hint.trim()}>
            <Text style={st.text}>Volver a analizar con esto</Text>
          </Pressable>
          <Text style={st.small}>{shot.uri ? 'Usa la misma foto. La IA lo toma como pista y manda lo que se ve en la foto.' : 'Cuanto más concreto, mejor: cantidades, cómo está hecho, salsas.'}</Text>
        </View>
      )}

      {shot.status !== 'loading' && (
        <Pressable style={st.ghost} onPress={onRetake}><Text style={st.text}>Repetir foto</Text></Pressable>
      )}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 20, paddingBottom: 32, gap: 12 },
  back: { minHeight: 44, justifyContent: 'center' },
  photo: { width: '100%', height: 200, borderRadius: 20, backgroundColor: C.faint },
  center: { alignItems: 'center', gap: 12, paddingVertical: 24 },
  card: { backgroundColor: C.card, borderRadius: 16, padding: 16 },
  h1: { color: C.text, fontSize: 22, fontWeight: '800' },
  text: { color: C.text, fontSize: 15 },
  bold: { color: C.text, fontSize: 15, fontWeight: '700' },
  muted: { color: C.muted, fontSize: 14 },
  small: { color: C.muted, fontSize: 12 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.line },
  step: { width: 44, height: 44, borderRadius: 12, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' },
  stepText: { color: C.text, fontSize: 20 },
  grams: { width: 58, textAlign: 'center', color: C.text, fontWeight: '700' },
  total: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingVertical: 12 },
  totalNum: { color: C.text, fontSize: 24, fontWeight: '800' },
  cta: { height: 54, borderRadius: 16, backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: C.onAccent, fontSize: 16, fontWeight: '800' },
  input: { minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: C.border, backgroundColor: C.bg, color: C.text, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15 },
  ghost: { height: 48, borderRadius: 16, borderWidth: 1.5, borderColor: C.off, alignItems: 'center', justifyContent: 'center' },
});
