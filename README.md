# Hot Guy Loading

App Android personal para perder grasa sin volverse loco contando calorías. Le haces una foto al plato, una IA te dice qué hay y cuántas calorías y proteína lleva, y además llevas tu plan de entrenamiento de 9 semanas, el agua y el peso en el mismo sitio.

La hice para mí, para bajar de 87,3 kg a 83 kg. El código está abierto por si a alguien le sirve como base para la suya.

- Web del proyecto: https://albertocll.github.io/hot-guy-loading/
- Demo en el navegador: https://albertocll.github.io/hot-guy-loading/demo/
- Descargar el APK: https://github.com/albertocll/hot-guy-loading/releases/latest

<p align="center">
  <img src="docs/capturas/1-hoy.png" width="200" alt="Pantalla Hoy">
  <img src="docs/capturas/2-analisis.png" width="200" alt="Análisis de un plato">
  <img src="docs/capturas/3-entreno.png" width="200" alt="Plan de entrenamiento">
  <img src="docs/capturas/4-ajustes.png" width="200" alt="Ajustes">
</p>

## Qué hace

- Foto al plato con la cámara. La IA identifica cada alimento, estima los gramos y calcula kcal y proteína. Si duda entre dos cantidades, coge la mayor, y cuenta aceite y salsas aunque apenas se vean.
- Puedes corregir los gramos de cada alimento con botones de más y menos antes de guardar. Se aplica un margen de seguridad configurable (10 % por defecto).
- La foto no se guarda. Se manda a la IA, se analiza y al guardar solo queda el resultado.
- Contador diario de kcal y proteína frente a tu objetivo.
- Plan de entrenamiento de 9 semanas en 3 bloques de 3 semanas, con días de tren superior (lunes, miércoles, viernes) y tren inferior (martes, jueves). Cada serie se marca al hacerla, y el cardio de cada día también.
- La semana y el día se eligen a mano, así que el plan no depende del calendario.
- Contador de agua con 5 shakers de 700 ml.
- Registro de peso diario con media móvil de 7 días, para que un día de retención no te engañe.
- Cuenta atrás de kilos hasta el objetivo, barra de progreso y racha de días cumpliendo las calorías.
- Recordatorio diario a las 8:00 para pesarte en ayunas.
- Todo se guarda en el móvil. No hay servidor ni cuenta.

## Con qué está hecha

- React Native 0.88 con Expo SDK 58 y TypeScript.
- expo-image-picker para la cámara y expo-image-manipulator para reducir la foto a 1024 px antes de mandarla.
- Visión por IA: Gemini Flash (API de Google, tiene capa gratuita) o Claude Haiku 5.5 (API de Anthropic, de pago por uso). La app llama a la API directamente desde el móvil, con la clave de cada usuario.
- expo-secure-store para guardar la clave de API cifrada en el dispositivo.
- AsyncStorage para comidas, pesos, agua y series.
- expo-notifications para el recordatorio diario.
- Compilación local del APK con Gradle (sin EAS ni servicios en la nube).
- react-native-web para la demo en el navegador, publicada con GitHub Pages.

## Estructura

```
App.tsx              navegación, cámara y flujo de análisis
src/ai.ts            prompt y llamadas a Gemini y Claude
src/plan.ts          las 9 semanas de entrenamiento
src/storage.ts       ajustes, datos, media de peso y racha
src/theme.ts         colores
src/screens/         pantallas Hoy, Análisis, Entreno y Ajustes
src/demo.ts          datos de ejemplo de la demo web
public/              foto de ejemplo de la demo web
compilar.bat         compila el APK en Windows
COMPILAR-APK.bat     lo mismo, con log y ventana que no se cierra
```

## Instalar el APK ya compilado

En la pestaña Releases del repositorio está `HotGuyLoading.apk`. Descárgalo en el móvil Android, ábrelo y acepta instalar desde orígenes desconocidos cuando te lo pida. Solo funciona en móviles arm64, que son prácticamente todos los de los últimos años.

## Conseguir la clave de API de Gemini (gratis)

1. Entra en aistudio.google.com con tu cuenta de Google.
2. Ve a "Get API key" (o "Obtener clave de API") y pulsa "Crear clave de API".
3. Ponle un nombre, deja el proyecto por defecto y pulsa "Crear clave".
4. Copia la clave. Empieza por `AIza`.

La capa gratuita de Gemini tiene límite de peticiones al día, de sobra para unas cuantas fotos. Ten en cuenta que en la capa gratuita Google puede usar lo que mandas para mejorar sus modelos. Si no te convence, usa Claude.

## Conseguir la clave de Claude (opcional, de pago)

1. Entra en console.anthropic.com y crea una cuenta.
2. Añade algo de saldo en Billing. Con 5 dólares hay para muchísimas fotos con Haiku.
3. En "API Keys" crea una clave. Empieza por `sk-ant-`.

## Meter la clave en la app

1. Abre la app y ve a Ajustes.
2. En el selector de proveedor elige "Gemini Flash" o "Claude Haiku".
3. Pega la clave en el campo de la clave de API.
4. Pulsa "Guardar cambios".
5. Vuelve a Hoy y haz una foto a un plato para comprobar que funciona.

La clave se guarda cifrada en el móvil con SecureStore y solo se envía a la API del proveedor que elijas. No está en el código ni en este repositorio. No la subas nunca a GitHub.

## Compilarla tú mismo

Necesitas Node.js 20 o superior y Android Studio instalado (trae el SDK de Android y el JDK).

En Windows:

1. Clona el repositorio en una ruta corta, por ejemplo `C:\hgl`. Windows tiene un límite de 260 caracteres en las rutas y la compilación nativa falla si la carpeta está muy anidada.
2. Haz doble clic en `COMPILAR-APK.bat`.
3. La primera vez tarda bastante. Al terminar tendrás `HotGuyLoading.apk` en la carpeta del proyecto y el detalle en `build-log.txt`.

En Mac o Linux:

```
npm install
npx expo prebuild --platform android
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a
```

El APK sale en `android/app/build/outputs/apk/release/app-release.apk`.

Para probar en desarrollo con el móvil conectado: `npx expo run:android`.

## La demo web

La misma app se puede exportar para el navegador con `npx expo export --platform web`. Sale en la carpeta `dist` y es lo que está publicado en la demo. En la web arranca con datos de ejemplo y, si no hay clave, "Hacer foto al plato" enseña un análisis de ejemplo. Con tu clave de Gemini en Ajustes puedes analizar fotos de verdad: la clave se queda solo en tu navegador.

## Adaptarla a ti

- Objetivos de kcal y proteína, peso inicial, peso objetivo, tamaño del shaker y litros de agua: desde la pantalla de Ajustes.
- El saludo de la pantalla Hoy está en `src/screens/Hoy.tsx`.
- El plan de entrenamiento está entero en `src/plan.ts`. Cada bloque es una lista de días con ejercicio, peso y tipo de progresión de series.
- El prompt que se manda a la IA está en `src/ai.ts`.

## Aviso

Las calorías de una foto son una estimación. Sirven para llevar la cuenta con cabeza, no como dato de laboratorio.

## Licencia

MIT. Puedes usarla, cambiarla y repartirla como quieras.
