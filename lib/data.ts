import type { Collection } from '@/types';

export const TINTS = [
  '#E4DFD3','#DED9CD','#D6CFC2','#E3DDD0','#D9D2C4',
  '#E7E2D6','#CFC8BA','#E1DBCE','#DAD3C5','#E5E0D4',
  '#D2CABB','#E0DACD',
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const;


export const COLLECTIONS: Collection[] = [
  { id:'atelier',    name:'Atelier Invierno',  season:'Otoño · Invierno 2026', desc:'Lana virgen, cashmere y algodón orgánico en una paleta de tierra y bosque.', tint:'#2b2e28', dark:true,  image:'/images/colecciones/atelier-invierno.webp' },
  { id:'esenciales', name:'Esenciales Eterno', season:'Todo el año',            desc:'La base del armario: piezas neutras que nunca pasan de moda.',              tint:'#D6CFC2', dark:false, image:'/images/colecciones/esenciales-eterno.webp' },
  { id:'sastre',     name:'Línea Sastre',      season:'Cápsula 2026',           desc:'Estructura y caída impecable para el día y la noche.',                      tint:'#23241f', dark:true,  image:'/images/colecciones/linea-sastre.webp' },
  { id:'lino',       name:'Cápsula Lino',      season:'Primavera · Verano',     desc:'Tejidos que respiran, tonos luz para los meses cálidos.',                   tint:'#E3DDD0', dark:false, image:'/images/colecciones/capsula-lino.webp' },
];

export function tintFor(id: number): string {
  return TINTS[(id - 1) % TINTS.length];
}

export function usd(n: number): string {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 !== 0 ? 2 : 0 });
}
