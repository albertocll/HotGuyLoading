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

La foto se reduce a 1024 px, se manda a la IA y se descarta al guardar. Solo queda el nombre del plato, las kcal y la proteína. Así no se llena la galería ni el almacenamiento de la app.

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
