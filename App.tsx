import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, StatusBar as RNStatusBar, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as Notifications from 'expo-notifications';
import { C } from './src/theme';
import { aviso } from './src/aviso';
import { Data, dayStr, getKey, loadData, saveData, timeStr } from './src/storage';
import { analyze } from './src/ai';
import { demoFoods } from './src/demo';
import Hoy from './src/screens/Hoy';
import Analisis, { Shot } from './src/screens/Analisis';
import Entreno from './src/screens/Entreno';
import Ajustes from './src/screens/Ajustes';

type Tab = 'hoy' | 'entreno' | 'ajustes';

// Márgenes para la barra de estado y la barra de navegación de Android (la app dibuja a pantalla completa)
const WEB = Platform.OS === 'web';
const TOP = Platform.OS === 'android' ? RNStatusBar.currentHeight ?? 24 : WEB ? 0 : 44;
const BOTTOM = Platform.OS === 'android' ? 40 : WEB ? 0 : 24;

if (!WEB) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
  });
}

async function setupReminder() {
  if (WEB) return;
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('peso', { name: 'Peso diario', importance: Notifications.AndroidImportance.DEFAULT });
    }
    const perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return;
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Hot Guy Loading', body: 'Toca pesarse: en ayunas y después del baño.' },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: 8, minute: 0, channelId: 'peso' },
    });
  } catch {}
}

export default function App() {
  const [data, setData] = useState<Data | null>(null);
  const [tab, setTab] = useState<Tab>('hoy');
  const [shot, setShot] = useState<Shot | null>(null);
  const shotId = useRef(0);
  const lastB64 = useRef('');

  useEffect(() => {
    loadData().then(setData);
    setupReminder();
  }, []);

  const update = useCallback((f: (d: Data) => Data) => {
    setData((d) => {
      if (!d) return d;
      const n = f(d);
      saveData(n);
      return n;
    });
  }, []);

  const takePhoto = async (text = '') => {
    if (!data) return;
    const key = await getKey(data.settings.provider);
    if (!key && WEB) {
      const uri = 'demo-plato.jpg'; // está en public/, se sirve junto a la demo
      setShot({ uri, status: 'done', dish: 'Pollo al curry con arroz (ejemplo)', foods: demoFoods });
      aviso('Análisis de ejemplo', 'Esto es un ejemplo. Para analizar tus propias fotos, pon tu clave de Gemini en Ajustes.');
      return;
    }
    if (!key) {
      aviso('Falta la clave', 'Pon la clave de la API en Ajustes antes de hacer la primera foto.');
      setTab('ajustes');
      return;
    }
    const perm = WEB ? { granted: true } : await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return aviso('Sin cámara', 'Dale permiso de cámara a la app para analizar los platos.');
    const res = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (res.canceled || !res.assets?.[0]) return;
    const id = ++shotId.current;
    const uri = res.assets[0].uri;
    lastB64.current = '';
    setShot({ uri, status: 'loading' });
    try {
      const img = await ImageManipulator.manipulate(uri).resize({ width: 768 }).renderAsync();
      const out = await img.saveAsync({ base64: true, compress: 0.6, format: SaveFormat.JPEG });
      lastB64.current = out.base64 || '';
      const r = await analyze(lastB64.current, data.settings, key, text);
      if (id === shotId.current) setShot({ uri, status: 'done', dish: r.dish, foods: r.foods, note: r.note });
    } catch (e: any) {
      if (id === shotId.current) setShot({ uri, status: 'error', error: e?.message || 'Error desconocido. Revisa la conexión y la clave.' });
    }
  };

  // Analiza solo con lo que el usuario escribe, sin foto
  const analyzeText = async (text: string) => {
    if (!data || !text.trim()) return;
    const key = await getKey(data.settings.provider);
    if (!key) {
      aviso('Falta la clave', 'Pon la clave de la API en Ajustes para analizar lo que has comido.');
      setTab('ajustes');
      return;
    }
    const id = ++shotId.current;
    lastB64.current = '';
    setShot({ uri: '', status: 'loading' });
    try {
      const r = await analyze('', data.settings, key, text);
      if (id === shotId.current) setShot({ uri: '', status: 'done', dish: r.dish, foods: r.foods, note: r.note });
    } catch (e: any) {
      if (id === shotId.current) setShot({ uri: '', status: 'error', error: e?.message || 'Error desconocido. Revisa la conexión y la clave.' });
    }
  };

  // Vuelve a analizar la misma foto con lo que el usuario dice que es
  const reanalyze = async (hint: string) => {
    if (!data || !shot) return;
    const key = await getKey(data.settings.provider);
    if (!key) {
      aviso('Falta la clave', 'Para analizar con tu pista, pon tu clave de la IA en Ajustes.');
      return;
    }
    const id = ++shotId.current;
    const uri = shot.uri;
    setShot({ uri, status: 'loading' });
    try {
      const r = await analyze(lastB64.current, data.settings, key, hint);
      if (id === shotId.current) setShot({ uri, status: 'done', dish: r.dish, foods: r.foods, note: r.note });
    } catch (e: any) {
      if (id === shotId.current) setShot({ uri, status: 'error', error: e?.message || 'Error desconocido. Revisa la conexión y la clave.' });
    }
  };

  const saveMeal = (name: string, kcal: number, protein: number) => {
    update((d) => ({
      ...d,
      meals: [...d.meals, { id: String(Date.now()), date: dayStr(), time: timeStr(), name, kcal, protein }],
    }));
    setShot(null);
    setTab('hoy');
  };

  if (!data) {
    return (
      <View style={[st.root, { alignItems: 'center', justifyContent: 'center' }]}>
        <ActivityIndicator color={C.accent} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <View style={[st.root, { paddingTop: TOP, paddingBottom: BOTTOM }]}>
        <View style={{ flex: 1 }}>
          {shot ? (
            <Analisis
              key={shot.uri + shot.status}
              shot={shot}
              margin={data.settings.margin}
              onSave={saveMeal}
              onRetake={() => takePhoto()}
              onHint={reanalyze}
              onBack={() => setShot(null)}
            />
          ) : tab === 'hoy' ? (
            <Hoy data={data} update={update} onPhoto={takePhoto} onText={analyzeText} />
          ) : tab === 'entreno' ? (
            <Entreno data={data} update={update} />
          ) : (
            <Ajustes data={data} update={update} />
          )}
        </View>
        {!shot && (
          <View style={st.nav}>
            {([
              ['hoy', 'Hoy'],
              ['entreno', 'Entreno'],
              ['ajustes', 'Ajustes'],
            ] as [Tab, string][]).map(([t, label]) => (
              <Pressable key={t} onPress={() => setTab(t)} style={st.navBtn}>
                <View style={[st.navMark, tab === t && { backgroundColor: C.accent }]} />
                <Text style={[st.navText, tab === t && { color: C.accent }]}>{label}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  nav: { height: 64, flexDirection: 'row', backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.faint },
  navBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6 },
  navMark: { width: 22, height: 3, borderRadius: 2, backgroundColor: 'transparent' },
  navText: { color: C.muted, fontSize: 13, fontWeight: '700' },
});
