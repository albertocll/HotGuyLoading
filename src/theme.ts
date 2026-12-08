export const C = {
  bg: '#0E0F11',
  card: '#1A1C20',
  line: '#2A2D33',
  faint: '#24272C',
  off: '#3D4148',
  border: '#33363C',
  text: '#F2F2F0',
  muted: '#9BA1A9',
  accent: '#C6F432',
  onAccent: '#0E0F11',
  danger: '#FF8A7A',
};

export const fmt = (n: number, d = 0) =>
  n.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
