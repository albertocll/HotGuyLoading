import { Alert, AlertButton, Platform } from 'react-native';

// Alert.alert no hace nada en la web, así que allí se usa alert/confirm del navegador
export function aviso(title: string, msg?: string, buttons?: AlertButton[]) {
  if (Platform.OS !== 'web') return Alert.alert(title, msg, buttons);
  const text = msg ? `${title}\n\n${msg}` : title;
  const action = buttons?.find((b) => b.style !== 'cancel' && b.onPress);
  if (action) {
    if (window.confirm(text)) action.onPress?.();
  } else {
    window.alert(text);
  }
}
