export const WHATSAPP_URL = 'https://wa.me/59898656914?text=Hola!%20Quiero%20consultar%20por%20una%20fiesta%20en%20Fashion%20Party';
export const INSTAGRAM_URL = 'https://www.instagram.com/fashionparty2025/';

export const SERVICIOS = [
  {
    icon: '🎈',
    title: 'Eventos Infantiles',
    desc: 'Cumpleaños temáticos con decoración, animación y menú especial para los más chicos.',
  },
  {
    icon: '👗',
    title: 'Despedidas',
    desc: 'Celebrá tu despedida de soltera/o con un espacio único, divertido y lleno de estilo.',
  },
  {
    icon: '🎉',
    title: 'Reuniones',
    desc: 'Espacio ideal para encuentros familiares, celebraciones y eventos privados.',
  },
];

export const EMPTY_RESERVA = {
  fecha: '',
  hora: '',
  nino: '',
  sena: '',
  talle_nino: '',
  entrada: '',
  menu_1: '',
  menu_2: '',
  cantidad_ninos: '',
  cantidad_adultos: '',
  edad: '',
  costos: '',
  notas: '',
};

export function formatMoney(value) {
  if (value == null || value === '') return '-';
  return new Intl.NumberFormat('es-UY', { style: 'currency', currency: 'UYU' }).format(Number(value));
}

export function formatDate(dateStr) {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('T')[0].split('-');
  return `${d}/${m}/${y}`;
}

export function formatTime(timeStr) {
  if (!timeStr) return '-';
  return timeStr.slice(0, 5);
}
