// Plan de 9 semanas: 3 bloques de 3 semanas. Cada ejercicio tiene carga y series por semana del bloque.
export type Ex = { name: string; load: string; sets: string };
type W = string | [string, string, string];
type R = 'std' | 'uni' | [string, string, string];

const STD: [string, string, string] = ['3 x 6', '3 x 8', '3 x 10'];
const UNI: [string, string, string] = ['3 x 6/6', '3 x 8/8', '3 x 10/10'];

type Raw = [string, W, R];
const kg = (w: string) => (w === '' ? '' : /[a-z]/.test(w) ? w : `${w} kg`);

function expand(day: Raw[], i: number): Ex[] {
  return day.map(([name, w, r]) => {
    const ws = Array.isArray(w) ? w[i] : w;
    const rs = r === 'std' ? STD[i] : r === 'uni' ? UNI[i] : r[i];
    return { name, load: kg(ws), sets: rs };
  });
}

const PL = "4 x 60''";
const PL90 = "4 x 90''";
const T21: [string, string, string] = ['3 x 7/7/7', '3 x 7/7/7', '3 x 7/7/7'];

const B1: Raw[][] = [
  [
    ['Press de banca', '80', 'std'],
    ['Jalón al pecho', '70', 'std'],
    ['Press inclinado con mancuernas', '70', 'std'],
    ['Remo con barra', '60', 'std'],
    ['Press de hombros con máquina', '40', 'std'],
    ['Laterales con polea', ['7,5', '7,5', '10'], ['3 x 6/6', '3 x 12/12', '3 x 6/6']],
    ['Tríceps polea trenzada', ['20', '25', '25'], ['3 x 6', '3 x 6', '3 x 8']],
    ['Curl de bíceps 21 barra Z', ['7,5', '10', '10'], T21],
  ],
  [
    ['Sentadillas', ['90', '90', '95'], ['3 x 4', '3 x 5', '3 x 4']],
    ['Peso muerto rumano', '60', 'std'],
    ['Prensa', '160', 'std'],
    ['Gemelos en haka', '40', 'uni'],
    ['Glúteo en máquina de disco', '120', 'std'],
    ['Extensión de piernas', '40', 'uni'],
    ['Lumbares', 'lastre 10 kg', 'std'],
    ['Plancha', '', [PL, PL, PL]],
  ],
  [
    ['Press militar con barra', '60', ['2 x 4', '3 x 4', '4 x 4']],
    ['Dominadas agarre abierto', 'lastre 15 kg', ['3 x 6', '4 x 6', '5 x 6']],
    ['Press banca agarre cerrado', '80', 'std'],
    ['Apertura con cables 21', ['12,5/10/7,5 kg', '12,5/10/7 kg', '12,5/12,5/10 kg'], T21],
    ['Remo de cable agarre cerrado', ['80', '70', '70'], 'std'],
    ['Hombro posterior con mancuernas', ['10', '10', '12,5'], 'std'],
    ['Curl de bíceps', '15', 'std'],
    ['Tríceps polea trenzada', ['20', '25', '25'], ['3 x 8', '3 x 6', '3 x 8']],
  ],
  [
    ['Haka', '30', 'std'],
    ['Hip thrust', '40', 'std'],
    ['Curl de piernas', '30', 'std'],
    ['Extensión de piernas', ['40', '40', '42,5'], ['3 x 8/8', '3 x 10/10', '3 x 6/6']],
    ['Glúteo en máquina de disco', ['120', '120', '130'], ['3 x 8', '3 x 10', '3 x 6']],
    ['Lumbares', ['lastre 10 kg', 'lastre 10 kg', 'lastre 15 kg'], ['3 x 8', '3 x 10', '3 x 6']],
    ['Plancha', '', [PL, PL, PL]],
  ],
  [
    ['Press de banca inclinado', ['70', '70', '80'], 'std'],
    ['Dominadas al fallo', '', ['3 x 15/10/5', '3 x 16/11/6', '3 x 16/11/6 (negativas)']],
    ['Fondos', 'lastre 20 kg', 'std'],
    ['Remo con pecho apoyado (máquina)', '90', ['3 x 6', '3 x 8/8', '3 x 10/10']],
    ['Press militar con barra', '50', 'std'],
    ['Extensión de tríceps en polea', '10', ['3 x 6/6', '3 x 6/6', '3 x 10/10']],
    ['Frontales', '12,5', 'std'],
    ['Martillo', '15', 'std'],
  ],
];

const B2: Raw[][] = [
  [
    ['Press de banca', '85', 'std'],
    ['Jalón al pecho', '75', 'std'],
    ['Press de banca con máquina', '70', 'std'],
    ['Remo de cable agarre cerrado', '75', 'std'],
    ['Press de hombros con máquina', '50', 'std'],
    ['Frontales', '15', 'std'],
    ['Tríceps polea trenzada', ['25', '25', '30'], ['3 x 10', '3 x 8', '3 x 6']],
    ['Curl de bíceps', '17,5', 'std'],
  ],
  [
    ['Sentadillas', ['100', '100', '105'], ['3 x 4', '3 x 5', '3 x 4']],
    ['Peso muerto rumano', '65', 'std'],
    ['Prensa', '180', 'std'],
    ['Gemelos en haka', '50', 'uni'],
    ['Extensión de pierna', '42,5', 'uni'],
    ['Glúteo en máquina de disco', '140', 'std'],
    ['Lumbares', 'lastre 15 kg', 'std'],
    ['Plancha', '', [PL, PL, PL]],
  ],
  [
    ['Press militar con barra', '65', ['2 x 4', '3 x 4', '4 x 4']],
    ['Dominadas agarre abierto', 'lastre 17,5 kg', ['3 x 6', '4 x 6', '5 x 6']],
    ['Press banca agarre cerrado', '85', 'std'],
    ['Apertura con máquina', '20', 'std'],
    ['Remo con pecho apoyado', '95', 'uni'],
    ['Laterales en polea', '7,5', 'std'],
    ['Curl con barra Z 21', '25', T21],
    ['Tríceps polea trenzada', '25', 'std'],
  ],
  [
    ['Prensa', '180', 'std'],
    ['Haka', '40', 'std'],
    ['Hip thrust', '60', 'std'],
    ['Curl de piernas', '35', 'std'],
    ['Extensión de piernas', ['42,5', '45', '45'], 'uni'],
    ['Glúteo en máquina de disco', ['130', '160', '160'], 'std'],
    ['Lumbares', ['lastre 15 kg', 'lastre 20 kg', 'lastre 20 kg'], 'std'],
    ['Plancha', '', [PL, PL, PL]],
  ],
  [
    ['Press de banca inclinado', '75', 'std'],
    ['Dominadas al fallo', '', ['3 x 17/12/7', '3 x 20/12/9', '3 al fallo (superar 20/12/9)']],
    ['Fondos', 'lastre 22,5 kg', 'std'],
    ['Remo con mancuernas', '25', 'std'],
    ['Extensión de tríceps en polea', ['7,5', '7,5', '10'], ['3 x 10', '3 x 8', '3 x 6']],
    ['Curl con barra Z 21', '25', T21],
    ['Tríceps polea trenzada', '25', ['3 x 8', '3 x 10', '3 x 12']],
    ['Hombro posterior', '12,5', 'std'],
  ],
];

const B3: Raw[][] = [
  [
    ['Press de banca', '90', 'std'],
    ['Jalón al pecho', '80', 'std'],
    ['Press de banca en máquina', '75', 'std'],
    ['Máquina de remo alto', '90', 'std'],
    ['Arnold press', '30', 'std'],
    ['Remo al cuello', '15', 'std'],
    ['Antebrazo barra Z', '35', 'std'],
    ['Curl de bíceps', '20', 'std'],
  ],
  [
    ['Sentadillas', ['110', '110', '115'], ['3 x 4', '3 x 5', '3 x 4']],
    ['Peso muerto rumano', '70', 'std'],
    ['Hip thrust', '65', 'std'],
    ['Prensa', '185', 'std'],
    ['Abductor', '60', 'std'],
    ['Gemelos sentado', '50', 'std'],
    ['Lumbares', 'lastre 20 kg', 'std'],
    ['Plancha', '', [PL90, PL90, PL90]],
  ],
  [
    ['Press militar con barra', '67,5', ['2 x 4', '3 x 4', '4 x 4']],
    ['Dominadas agarre abierto', 'lastre 20 kg', ['3 x 6', '4 x 6', '5 x 6']],
    ['Press banca agarre cerrado', '87,5', 'std'],
    ['Remo con barra', '75', 'std'],
    ['Flexiones', '', ['2 x 35/10', '2 x 35/10', '2 x 35/10']],
    ['Posterior con mancuernas', '15', 'std'],
    ['Curl de martillo', '25 kg por mancuerna', 'std'],
    ['Antebrazo barra Z', '35', 'std'],
  ],
  [
    ['Sentadilla', '105', ['3 x 5', '3 x 5', '3 x 5']],
    ['Haka', '45', 'std'],
    ['Prensa', '185', 'std'],
    ['Extensión de piernas', '47,5', 'uni'],
    ['Hip thrust', '65', 'std'],
    ['Abductor', '60', 'std'],
    ['Lumbares', 'lastre 20 kg', 'std'],
    ['Plancha', '', [PL90, PL90, PL90]],
  ],
  [
    ['Press de banca inclinado', '77,5', 'std'],
    ['Jalón a una mano', '35 kg por brazo', 'uni'],
    ['Tríceps polea trenzada', '27,5', 'std'],
    ['Remo de cable agarre cerrado', '77,5', 'std'],
    ['Press militar con barra', '52,5', 'std'],
    ['Extensión de tríceps con mancuerna', '10', 'std'],
    ['Antebrazo barra Z', '35', 'std'],
    ['Fondos', 'lastre 25 kg', 'std'],
  ],
];

export const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
export const DAY_KIND = ['Tren superior', 'Tren inferior', 'Tren superior', 'Tren inferior', 'Tren superior'];

export function workout(week: number, day: number): Ex[] {
  const block = [B1, B2, B3][Math.floor((week - 1) / 3)];
  return expand(block[day], (week - 1) % 3);
}

export const setCount = (sets: string) => Math.max(1, parseInt(sets, 10) || 1);
