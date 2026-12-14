import { useEffect, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { C } from '../theme';
import { aviso } from '../aviso';
import { Data, GEMINI_MODELS, getKey, Provider, setKey, Settings } from '../storage';
import { getLastFailure } from '../ai';

type Props = { data: Data; update: (f: (d: Data) => Data) => void };

const NUM: [keyof Settings, string, string][] = [
  ['kcalGoal', 'Calorías al día', 'kcal'],
  ['proteinGoal', 'Proteína al día', 'g'],
  ['margin', 'Margen en las fotos', '%'],
  ['startKg', 'Peso de partida', 'kg'],
  ['targetKg', 'Peso objetivo', 'kg'],
  ['shakerMl', 'Tamaño del shaker', 'ml'],
  ['waterGoalL', 'Agua al día', 'L'],
];

export default function Ajustes({ data, update }: Props) {
  const s = data.settings;
  const [draft, setDraft] = useState<Record<string, string>>(
    Object.fromEntries(NUM.map(([k]) => [k, String(s[k]).replace('.', ',')]))
  );
  const [key, setKeyText] = useState('');
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    getKey(s.provider).then((k) => {
      setHasKey(!!k);
      setKeyText('');
    });
  }, [s.provider]);

  const setProvider = (p: Provider) => update((d) => ({ ...d, settings: { ...d.settings, provider: p } }));
  const setGeminiModel = (m: string) => update((d) => ({ ...d, settings: { ...d.settings, geminiModel: m } }));
  const fail = getLastFailure();
  const p2 = (n: number) => String(n).padStart(2, '0');

  const save = async () => {
    const next: Partial<Settings> = {};
    for (const [k, label] of NUM) {
      const v = parseFloat((draft[k] || '').replace(',', '.'));
      if (!(v > 0)) return aviso('Revisa los datos', `"${label}" tiene que ser un número.`);
      (next as any)[k] = v;
    }
    if (key.trim()) {
      await setKey(s.provider, key.trim());
      setHasKey(true);
      setKeyText('');
    }
    update((d) => ({ ...d, settings: { ...d.settings, ...next } }));
    aviso('Guardado', 'Cambios guardados.');
  };

  return (
    <ScrollView contentContainerStyle={st.wrap} keyboardShouldPersistTaps="handled">
      <Text style={st.h1}>Ajustes</Text>

      <Text style={st.label}>IA para analizar las fotos</Text>
      <View style={st.seg}>
        {(['claude', 'gemini'] as Provider[]).map((p) => (
          <Pressable key={p} onPress={() => setProvider(p)} style={[st.segBtn, s.provider === p && st.segOn]}>
            <Text style={[st.segText, s.provider === p && { color: C.text }]}>{p === 'claude' ? 'Claude Haiku' : 'Gemini'}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={st.small}>
        {s.provider === 'claude'
          ? 'De pago, unos céntimos al mes con dos fotos al día.'
          : 'Gratis con límites. Google usa las fotos para entrenar sus modelos. Si Gemini falla y hay clave de Claude guardada, se usa Claude de reserva.'}
      </Text>

      {s.provider === 'gemini' && (
        <>
          <Text style={st.label}>Modelo de Gemini</Text>
          <View style={st.seg}>
            {GEMINI_MODELS.map((m) => (
              <Pressable key={m.id} onPress={() => setGeminiModel(m.id)} style={[st.segBtn, s.geminiModel === m.id && st.segOn]}>
                <Text style={[st.segText, { fontSize: 13 }, s.geminiModel === m.id && { color: C.text }]}>{m.label}</Text>
              </Pressable>
            ))}
          </View>
        </>
      )}

      <Text style={st.label}>Clave de la API de {s.provider === 'claude' ? 'Claude' : 'Gemini'}</Text>
      <TextInput
        value={key}
        onChangeText={setKeyText}
        placeholder={hasKey ? 'Guardada · escribe para cambiarla' : s.provider === 'claude' ? 'sk-ant-...' : 'AIza...'}
        placeholderTextColor={C.off}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        style={st.input}
      />
      <Text style={st.small}>
        {Platform.OS === 'web'
          ? 'En la demo se guarda solo en este navegador y solo se usa para llamar a la IA.'
          : 'Se guarda cifrada en el móvil y solo se usa para llamar a la IA.'}
      </Text>

      {fail && (
        <Text style={st.small}>
          Último error: {fail.provider} {fail.status} ({fail.model}), {p2(fail.at.getDate())}/{p2(fail.at.getMonth() + 1)} {p2(fail.at.getHours())}:{p2(fail.at.getMinutes())}
        </Text>
      )}

      <Text style={[st.label, { marginTop: 8 }]}>Objetivos</Text>
      <View style={st.card}>
        {NUM.map(([k, label, unit], i) => (
          <View key={k} style={[st.row, i < NUM.length - 1 && st.rowLine]}>
            <Text style={st.text}>{label}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <TextInput
                value={draft[k]}
                onChangeText={(t) => setDraft({ ...draft, [k]: t })}
                keyboardType="decimal-pad"
                style={st.num}
              />
              <Text style={st.muted}>{unit}</Text>
            </View>
          </View>
        ))}
      </View>

      <Pressable style={st.cta} onPress={save}><Text style={st.ctaText}>Guardar cambios</Text></Pressable>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 20, paddingBottom: 40, gap: 10 },
  h1: { color: C.text, fontSize: 30, fontWeight: '800', marginBottom: 4 },
  label: { color: C.muted, fontSize: 13, fontWeight: '700' },
  text: { color: C.text, fontSize: 15 },
  muted: { color: C.muted, fontSize: 14, width: 40 },
  small: { color: C.muted, fontSize: 12 },
  seg: { flexDirection: 'row', backgroundColor: C.faint, borderRadius: 14, padding: 4, gap: 4 },
  segBtn: { flex: 1, height: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: C.off },
  segText: { color: C.muted, fontWeight: '700', fontSize: 15 },
  input: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: C.border, backgroundColor: C.card, color: C.text, paddingHorizontal: 14, fontSize: 15 },
  card: { backgroundColor: C.card, borderRadius: 16, paddingHorizontal: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 52 },
  rowLine: { borderBottomWidth: 1, borderBottomColor: C.line },
  num: { width: 80, height: 40, color: C.text, fontSize: 15, fontWeight: '700', textAlign: 'right', paddingHorizontal: 8 },
  cta: { height: 54, borderRadius: 16, backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  ctaText: { color: C.onAccent, fontSize: 16, fontWeight: '800' },
});
