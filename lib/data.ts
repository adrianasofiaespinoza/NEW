import type { Product, Collection } from '@/types';

export const TINTS = [
  '#E4DFD3','#DED9CD','#D6CFC2','#E3DDD0','#D9D2C4',
  '#E7E2D6','#CFC8BA','#E1DBCE','#DAD3C5','#E5E0D4',
  '#D2CABB','#E0DACD',
];

export const SIZES = ['XS','S','M','L','XL'];

export const PRODUCTS: Product[] = [
  { id:1,  name:'Abrigo de lana',      cat:'Abrigos',    gender:'Mujer',  price:249, badge:'Nuevo',  colors:['#3B4A3F','#1f221d','#b8a98f'], image: '/images/products/abrigo-de-lana.jpg' },
  { id:2,  name:'Camisa de algodón',   cat:'Camisas',    gender:'Hombre', price:59,  badge:'',       colors:['#EDEBE3','#cdd3da','#2e3a56'], image: '/images/products/camisa-de-algodon.jpeg' },
  { id:3,  name:'Pantalón sastre',     cat:'Pantalones', gender:'Mujer',  price:89,  badge:'',       colors:['#23241f','#6b6e66','#b8a98f'], image: '/images/products/pantalon-sastre.jpeg' },
  { id:4,  name:'Jersey de punto',     cat:'Punto',      gender:'Hombre', price:79,  badge:'Nuevo',  colors:['#b8a98f','#9c3b32','#3B4A3F'], image: '/images/products/jersey-de-punto.jpeg' },
  { id:5,  name:'Vestido midi',        cat:'Vestidos',   gender:'Mujer',  price:119, badge:'',       colors:['#1f221d','#7a5c3e'],           image: '/images/products/vestido-midi.jpeg' },
  { id:6,  name:'Gabardina',           cat:'Abrigos',    gender:'Mujer',  price:199, badge:'',       colors:['#b8a98f','#3B4A3F'],           image: '/images/products/gabardina.jpeg' },
  { id:7,  name:'Camiseta esencial',   cat:'Básicos',    gender:'Hombre', price:29,  badge:'',       colors:['#EDEBE3','#23241f','#3B4A3F'], image: '/images/products/camiseta-esencial.jpeg' },
  { id:8,  name:'Falda plisada',       cat:'Faldas',     gender:'Mujer',  price:69,  badge:'',       colors:['#23241f','#2e3a56'],           image: '/images/products/Falda-plisada.jpeg' },
  { id:9,  name:'Blazer estructurado', cat:'Chaquetas',  gender:'Mujer',  price:159, badge:'Nuevo',  colors:['#3B4A3F','#23241f','#b8a98f'], image: '/images/products/blazer-estructurado.jpeg' },
  { id:10, name:'Bolso de piel',       cat:'Accesorios', gender:'Unisex', price:139, badge:'',       colors:['#7a5c3e','#23241f'],           image: '/images/products/Bolso-de-piel.jpeg' },
  { id:11, name:'Zapatos derby',       cat:'Calzado',    gender:'Hombre', price:129, badge:'',       colors:['#23241f','#7a5c3e'],           image: '/images/products/Zapatos-derby.jpeg' },
  { id:12, name:'Bufanda de lana',     cat:'Accesorios', gender:'Unisex', price:49,  badge:'Nuevo',  colors:['#9c3b32','#3B4A3F','#b8a98f'], image: '/images/products/bufanda-de-lana.jpeg' },
];

export const COLLECTIONS: Collection[] = [
  { id:'atelier',    name:'Atelier Invierno',  season:'Otoño · Invierno 2026', desc:'Lana virgen, cashmere y algodón orgánico en una paleta de tierra y bosque.', tint:'#2b2e28', dark:true,  image:'/images/Colecciones/Atelier-Invierno.jpg' },
  { id:'esenciales', name:'Esenciales Eterno', season:'Todo el año',            desc:'La base del armario: piezas neutras que nunca pasan de moda.',              tint:'#D6CFC2', dark:false, image:'/images/Colecciones/Esenciales-Eterno.jpeg' },
  { id:'sastre',     name:'Línea Sastre',      season:'Cápsula 2026',           desc:'Estructura y caída impecable para el día y la noche.',                      tint:'#23241f', dark:true,  image:'/images/Colecciones/Linea-sastre.jpeg' },
  { id:'lino',       name:'Cápsula Lino',      season:'Primavera · Verano',     desc:'Tejidos que respiran, tonos luz para los meses cálidos.',                   tint:'#E3DDD0', dark:false, image:'/images/Colecciones/Capsula-Lino.jpeg' },
];

export function tintFor(id: number): string {
  return TINTS[(id - 1) % TINTS.length];
}

export function usd(n: number): string {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 !== 0 ? 2 : 0 });
}
