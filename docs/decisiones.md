# Decisiones

Qué se eligió en Hot Guy Loading y por qué.

## Sin backend

La app llama a la API de la IA directamente desde el móvil con la clave de cada usuario. Es una app personal: un servidor solo añadiría coste, mantenimiento y un sitio más donde guardar datos de salud. Los datos (comidas, pesos, agua y series) se quedan en el móvil con AsyncStorage, y la clave en `expo-secure-store`, que usa el Keystore de Android.

## Dos proveedores de IA

- **Gemini Flash** es la opción por defecto en la demo porque tiene capa gratuita. A cambio, en esa capa Google puede usar las fotos para entrenar sus modelos, y la app lo avisa en Ajustes.
- **Claude Haiku** es de pago por uso pero barato, y no entrena con lo que mandas.

Los dos usan el mismo prompt y la misma forma de respuesta, así que cambiar de uno a otro es un selector en Ajustes.

## Redondear hacia arriba

El objetivo es perder grasa, así que equivocarse por exceso es mejor que por defecto. El prompt pide coger la cantidad mayor cuando hay duda y contar aceite y salsas. Encima la app suma un margen configurable, del 10 % por defecto.

## La foto no se guarda

La foto se reduce a 768 px, se manda a la IA y se descarta al guardar. Solo queda el nombre del plato, las kcal y la proteína. Así no se llena la galería ni el almacenamiento de la app.

## Peso con media de 7 días

El peso de un día sube y baja con el agua, la sal o lo que cenaste. La app pide pesarse cada mañana en ayunas y enseña la media de los últimos 7 días, que es lo que se usa para la cuenta atrás hasta el objetivo.

## Semana y día elegidos a mano

El plan tiene 9 semanas de lunes a viernes, pero en la vida real una semana de entreno a veces ocupa más de 7 días. Por eso la pantalla Entreno no mira la fecha: tú eliges la semana y el día que te toca.

## Compilar el APK en local

El APK se compila con Gradle en el propio ordenador, sin EAS. En Windows aparecieron dos problemas:

- **Límite de 260 caracteres en las rutas.** La compilación nativa de `react-native-safe-area-context` generaba rutas demasiado largas. Se quitó esa librería y los márgenes de la barra de estado y de navegación se calculan a mano en `App.tsx`. Además, conviene clonar el repo en una ruta corta.
- **R8 muy lento.** Se desactivó la minificación de la build de release y se subió la memoria de Gradle a 4 GB. `compilar.bat` aplica los dos cambios solo después de generar la carpeta `android`.

Solo se compila para `arm64-v8a`, que cubre casi todos los móviles actuales y hace la build más rápida.

## Demo web

La misma base de código se exporta a la web con `react-native-web`. En la web cambian tres cosas:

- Arranca con datos de ejemplo si no hay nada guardado.
- La clave se guarda en el navegador, porque SecureStore no existe en la web.
- Los avisos usan `alert` y `confirm` del navegador, porque `Alert.alert` de React Native no hace nada allí.

## Modelo de IA, reintentos y reserva (dic-2026)

Las fotos fallaban mucho y la app solo enseñaba un error genérico. Cambios:

- Gemini usa por defecto `gemini-3.5-flash-lite`, fijado por versión. Su cuota gratuita diaria es mucho mayor que la de Flash. Flash (`gemini-3.8-flash`) sigue disponible en Ajustes. Ya no se usan alias `-latest`, que cambian de modelo sin avisar. Quien tuviera guardado `gemini-flash-latest` pasa solo al nuevo modelo.
- Cada llamada tiene un límite de 30 s. Se reintenta hasta 2 veces (a los 2 s y a los 5 s) solo con 429, 5xx o error de red. Nunca con 400, 401, 403 o 404. La cuota diaria agotada de Gemini no se reintenta, porque esperar unos segundos no la arregla.
- Si Gemini da 429, 5xx o datos no válidos, la app prueba con Claude Haiku sin preguntar, pero solo si hay clave de Claude guardada. La pantalla lo indica con "Analizado con Claude (reserva)".
- Gemini responde con un esquema JSON fijo (`responseSchema`). Antes de guardar, la app comprueba cada alimento (gramos 1–2.000, kcal 0–900 por 100 g, proteína 0–100 por 100 g) y los totales (50–3.000 kcal, 0–200 g de proteína). Un alimento imposible se descarta. Unos totales imposibles hacen que el análisis se rechace.
- Los errores dicen el motivo: cuota, clave, modelo, servidor, red o tiempo agotado. El último fallo se ve en Ajustes (proveedor, modelo, código y hora). Se guarda solo en memoria y nunca incluye la clave ni la foto.
- Lo que escribe el usuario es un dato. Va entre comillas «…», limpio de comillas y saltos de línea, y el prompt dice que es solo una pista: si la foto muestra otra cosa, manda la foto.

## Fase B: clave en servidor (pendiente)

La regla del proyecto es que la clave de la IA vive en un servidor y nunca en la app. Hoy la clave se guarda cifrada en el móvil y la app llama directa a Google y Anthropic. Se mantiene así de momento porque permite arreglar los fallos ya.

La Fase B pone un proxy fino en medio: una sola función (en el servidor de Alberto o en un Cloudflare Worker gratuito) que recibe `{ image, hint }`, guarda las claves, llama a Gemini o a Claude y devuelve solo el JSON validado. En `src/ai.ts` ya está `analyzeViaProxy()`, con la misma firma que `analyze()`, que lee la URL de `EXPO_PUBLIC_PROXY_URL`. Está vacía por defecto y nada la llama todavía. Cuando haya servidor y URL, `App.tsx` cambia `analyze` por `analyzeViaProxy`, se quita la cabecera `anthropic-dangerous-direct-browser-access` y desaparece el campo de clave de Ajustes.
