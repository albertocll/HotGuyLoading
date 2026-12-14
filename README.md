# 🔥 Hot Guy Loading

> **Calorías por foto con IA y plan de entreno para Android.** Le haces una foto al plato, la IA te dice qué hay, cuántas calorías y cuánta proteína lleva, y en la misma app llevas tu plan de 9 semanas, el agua y el peso.

[![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Gemini](https://img.shields.io/badge/Gemini-Flash-4285F4?logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Claude API](https://img.shields.io/badge/Claude_API-Haiku-D97757?logo=anthropic&logoColor=white)](https://docs.anthropic.com/)
[![Android](https://img.shields.io/badge/Android-APK-3DDC84?logo=android&logoColor=white)](https://github.com/albertocll/HotGuyLoading/releases/latest)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-C6F432)](LICENSE)

**Web:** [albertocll.github.io/HotGuyLoading](https://albertocll.github.io/HotGuyLoading/) · [Demo en el navegador](https://albertocll.github.io/HotGuyLoading/demo/)

**Pruébala en Android:** [descarga el APK](https://github.com/albertocll/HotGuyLoading/releases/latest/download/HotGuyLoading.apk). Solo necesitas una clave gratuita de Gemini para analizar tus fotos. Más abajo está [cómo conseguirla](#-la-clave-de-la-ia).

![Hot Guy Loading: pantalla Hoy, análisis de un plato y plan de entreno](docs/img/mockup.png)

---

## 📖 Sobre el proyecto

**Hot Guy Loading** nace de un problema concreto: quería bajar de 87,3 a 83 kg y apuntar cada comida a mano en una app de calorías es tan pesado que acabas dejándolo. Así que me hice la mía.

- Le haces una **foto al plato** y la IA separa cada alimento, estima los gramos y calcula **kcal y proteína**. Si duda entre dos cantidades, coge la mayor, y cuenta el aceite y las salsas aunque apenas se vean.
- Antes de guardar puedes **ajustar los gramos** de cada alimento con un toque. Encima se suma un **margen de seguridad** del 10 % que se puede cambiar.
- **La foto no se guarda.** Se manda a la IA, se analiza y al guardar solo queda el resultado.
- En la misma app va mi **plan de entrenamiento de 9 semanas**, el **agua** del día y el **peso** con media de 7 días.

Proyecto personal de Alberto ([github.com/albertocll](https://github.com/albertocll)). App en React Native con Expo, sin servidor propio: todo se guarda en el móvil.

---

## 📍 Estado del proyecto

A 8 de diciembre de 2026, la app está terminada y la uso a diario.

| | Estado |
|---|---|
| App Android (Hoy, análisis de fotos, Entreno y Ajustes) | Hecha y en uso |
| Análisis de fotos con Gemini Flash y Claude Haiku | Hecho |
| APK | Publicado en [Releases](https://github.com/albertocll/HotGuyLoading/releases/latest) |
| Demo web con datos de ejemplo | Publicada en [GitHub Pages](https://albertocll.github.io/HotGuyLoading/demo/) |
| Web de presentación | Publicada en [GitHub Pages](https://albertocll.github.io/HotGuyLoading/) |
| Versión para iPhone | Investigada, sin empezar |

### el APK

<p align="center">
  <a href="https://albertocll.github.io/HotGuyLoading/descargar/"><img src="docs/img/qr-apk.png" alt="Código QR que descarga el APK" width="180"></a>
</p>

Escanea el código con el móvil o [descarga el APK](https://github.com/albertocll/HotGuyLoading/releases/latest/download/HotGuyLoading.apk) y ábrelo. Android pedirá permiso para instalar apps de fuera de Play Store. Solo funciona en móviles Android de 64 bits, que son prácticamente todos los de los últimos años.

Es la app real, sin datos de ejemplo. Para que la cámara analice platos hay que poner una clave de IA en Ajustes (ver [la clave de la IA](#-la-clave-de-la-ia)).

---

## 📱 Pantallas

<p align="center">
  <img src="docs/img/demo.gif" alt="Recorrido por la app: pantalla Hoy, agua, análisis de un plato, guardar la comida, plan de entreno y ajustes" width="320">
</p>

<p align="center"><em>Agua, análisis de un plato, guardar la comida, marcar series y ajustes, en 19 segundos.</em></p>

| Hoy | Análisis del plato | Entreno | Ajustes |
|:---:|:---:|:---:|:---:|
| ![Hoy](docs/img/hoy.png) | ![Análisis](docs/img/analisis.png) | ![Entreno](docs/img/entreno.png) | ![Ajustes](docs/img/ajustes.png) |

Las capturas salen de la **demo web**, con datos de ejemplo. Para verla en tu navegador:

```bash
npm install
npx expo start --web
```

La demo arranca con una semana de pesos, comidas y series ya marcadas. Si no hay clave, "Hacer foto al plato" enseña un análisis de ejemplo. Los datos de ejemplo solo se cargan en la web: en el móvil la app empieza vacía.

---

## ✨ Características

- 📸 **Calorías por foto**: la IA identifica cada alimento, estima los gramos y calcula kcal y proteína
- ✍️ **Dile lo que has comido**: escribe el plato antes de la foto para darle una pista a la IA, o analiza solo con el texto si no tienes foto
- 💬 **Corrígela si se equivoca**: dile qué es el plato y vuelve a analizar la misma foto
- ➕ **Ajuste rápido de gramos** con botones de más y menos, de 10 en 10 g y de 5 en 5 g para aceites y salsas
- 🛡️ **Margen de seguridad** configurable (10 % por defecto) que redondea hacia arriba
- 🗑️ **Sin galería de platos**: la foto se borra al guardar y solo queda el resultado
- 🎯 **Objetivo diario** de kcal y proteína con barras de progreso
- 🏋️ **Plan de 9 semanas** en 3 bloques: tren superior lunes, miércoles y viernes, inferior martes y jueves, con cada serie marcable
- 🚴 **Bici 3 veces por semana**: 30 min hasta gastar 300 kcal, con un contador de 3 sesiones por semana del plan
- 📅 **Semana y día a mano**: el plan no depende del calendario, para quien reparte una semana de entreno en más días
- 💧 **Agua** con 5 shakers de 700 ml
- ⚖️ **Peso diario con media móvil de 7 días**, para que un día de retención no engañe
- ⏳ **Cuenta atrás** de kilos hasta el objetivo, barra de progreso y **racha** de días cumpliendo
- 🔔 **Recordatorio** a las 8:00 para pesarte en ayunas
- 🔐 **Clave de la IA cifrada** en el almacén seguro de Android
- 📴 **Sin servidor ni cuenta**: todo se guarda en el móvil

---

## 🛠 Stack tecnológico

### App móvil
- **Framework:** React Native 0.88 con Expo SDK 58
- **Lenguaje:** TypeScript 6
- **Cámara:** `expo-image-picker`, y `expo-image-manipulator` para reducir la foto a 768 px antes de mandarla
- **Almacenamiento:** AsyncStorage para comidas, pesos, agua y series, y `expo-secure-store` (Keystore de Android) para la clave
- **Notificaciones:** `expo-notifications` para el recordatorio diario
- **Web:** `react-native-web` para la demo

### IA
- **Gemini Flash-Lite** (`gemini-3.5-flash-lite`, por defecto) o **Gemini Flash** (`gemini-3.8-flash`), con capa gratuita
- **Claude Haiku 5.5** (`claude-haiku-5-5`), de pago por uso
- Un solo prompt para los dos, que obliga a responder en JSON con nombre, gramos, kcal por 100 g y proteína por 100 g de cada alimento

### Build y publicación
- **APK:** compilación local con Gradle, sin EAS ni servicios en la nube
- **Web y demo:** `expo export --platform web` publicado en GitHub Pages

---

## 🏗 Arquitectura

```mermaid
flowchart LR
    Cam["📸 Cámara"] --> App["📱 App Expo<br/>React Native + TypeScript"]
    App -- "Foto reducida a 768 px" --> IA["🤖 Gemini Flash<br/>o Claude Haiku"]
    IA -- "JSON con alimentos y gramos" --> App
    App --> Store[("💾 AsyncStorage<br/>comidas, peso, agua, series")]
    App --> Key[("🔐 SecureStore<br/>clave de la IA")]
```

No hay backend. La app llama a la API de la IA directamente con la clave de cada usuario, que se queda cifrada en su móvil. Más detalle en [decisiones](docs/decisiones.md).

---

## 📁 Estructura del repositorio

```
HotGuyLoading/
├── App.tsx                  Navegación, cámara y flujo de análisis
├── src/
│   ├── ai.ts                Prompt y llamadas a Gemini y a Claude
│   ├── plan.ts              Las 9 semanas de entrenamiento
│   ├── storage.ts           Ajustes, datos, media de peso y racha
│   ├── demo.ts              Datos de ejemplo de la demo web
│   ├── aviso.ts             Avisos que también funcionan en la web
│   ├── theme.ts             Colores
│   └── screens/             Hoy, Análisis, Entreno y Ajustes
├── assets/                  Icono y pantalla de carga
├── public/                  Foto de ejemplo de la demo web
├── docs/
│   ├── img/                 Capturas, portada, GIF y QR
│   └── decisiones.md        Qué se eligió y por qué
├── compilar.bat             Compila el APK en Windows
└── COMPILAR-APK.bat         Lo mismo, con log y ventana que no se cierra
```

---

## 🔑 La clave de la IA

### Gemini (gratis)

1. Entra en [aistudio.google.com](https://aistudio.google.com) con tu cuenta de Google.
2. Ve a "Get API key" (o "Obtener clave de API") y pulsa "Crear clave de API".
3. Ponle un nombre, deja el proyecto por defecto y pulsa "Crear clave".
4. Copia la clave. Empieza por `AIza`.

La capa gratuita tiene un límite de peticiones al día y por proyecto. Con Flash-Lite da para bastantes fotos; con Flash el límite es mucho más bajo. Si guardas también una clave de Claude, la app la usa de reserva cuando Gemini falla. En la capa gratuita Google puede usar lo que mandas para mejorar sus modelos. Si no te convence, usa Claude.

### Claude (de pago)

1. Entra en [console.anthropic.com](https://console.anthropic.com) y crea una cuenta.
2. Añade algo de saldo en Billing. Con 5 dólares hay para muchísimas fotos con Haiku.
3. En "API Keys" crea una clave. Empieza por `sk-ant-`.

### Meterla en la app

1. Abre la app y ve a **Ajustes**.
2. En el selector de proveedor elige **Gemini Flash** o **Claude Haiku**.
3. Pega la clave y pulsa **Guardar cambios**.
4. Vuelve a **Hoy** y hazle una foto a un plato.

La clave no está en el código ni en este repositorio. No la subas nunca a GitHub.

---

## ⚙ Puesta en marcha

### Requisitos
- Node.js 20 o superior
- Android Studio (trae el SDK de Android y el JDK)

### App en el móvil o en el emulador

```bash
npm install
npx expo run:android
```

### Demo web

```bash
npx expo start --web             # en local
npx expo export --platform web   # la build que va a GitHub Pages, en dist/
```

### Compilar el APK

En Windows:

1. Clona el repositorio en una ruta corta, por ejemplo `C:\hgl`. Windows tiene un límite de 260 caracteres en las rutas y la compilación nativa falla si la carpeta está muy anidada.
2. Haz doble clic en `COMPILAR-APK.bat`.
3. La primera vez tarda bastante. Al terminar tendrás `HotGuyLoading.apk` en la carpeta del proyecto y el detalle en `build-log.txt`.

En Mac o Linux:

```bash
npm install
npx expo prebuild --platform android
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a
```

El APK sale en `android/app/build/outputs/apk/release/app-release.apk`.

### Adaptarla a ti
- Objetivos de kcal y proteína, peso inicial, peso objetivo, tamaño del shaker y litros de agua: desde **Ajustes**.
- El saludo de la pantalla Hoy está en `src/screens/Hoy.tsx`.
- El plan de entrenamiento entero está en `src/plan.ts`. Cada bloque es una lista de días con ejercicio, peso y tipo de progresión.
- El prompt de la IA está en `src/ai.ts`.

---

## 🎨 Paleta

| Color | HEX | Uso |
|-------|-----|-----|
| ⬛ Fondo | `#0E0F11` | Fondo de la app |
| ◼️ Tarjeta | `#1A1C20` | Tarjetas y barra de navegación |
| 🟩 Lima | `#C6F432` | Acento, progreso y botones |
| ⬜ Texto | `#F2F2F0` | Texto principal |
| 🩶 Gris | `#9BA1A9` | Texto secundario |

---

## 🗺 Hoja de ruta

- [x] Plan de entrenamiento de 9 semanas en la app
- [x] Calorías y proteína por foto con Gemini y Claude
- [x] Agua, peso con media de 7 días, racha y recordatorio
- [x] APK compilado en local
- [x] Demo web y web de presentación en GitHub Pages
- [ ] Botón de "siguiente día" en Entreno
- [ ] Más proveedores de IA gratuitos
- [ ] Versión para iPhone

---

## ⚠️ Aviso

Las calorías de una foto son una estimación. Sirven para llevar la cuenta con cabeza, no como dato de laboratorio.

---

## 👤 Autor

**Alberto Claros López**
- 💻 GitHub: [@albertocll](https://github.com/albertocll)

---

## 📄 Licencia

MIT. Puedes usarla, cambiarla y repartirla como quieras. Ver [LICENSE](LICENSE).
