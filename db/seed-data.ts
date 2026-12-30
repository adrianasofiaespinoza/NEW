import type { Product } from '@/types';

/** Initial catalog loaded by `npm run db:seed`. Brand and products are fictional. */
export const SEED_PRODUCTS: Product[] = [
  { id:1,  name:'Abrigo de lana',      cat:'Abrigos',    gender:'Mujer',  price:249, badge:'Nuevo',  colors:['#3B4A3F','#1f221d','#b8a98f'], image: '/images/products/abrigo-de-lana.webp' },
  { id:2,  name:'Camisa de algodón',   cat:'Camisas',    gender:'Hombre', price:59,  badge:'',       colors:['#EDEBE3','#cdd3da','#2e3a56'], image: '/images/products/camisa-de-algodon.webp' },
  { id:3,  name:'Pantalón sastre',     cat:'Pantalones', gender:'Mujer',  price:89,  badge:'',       colors:['#23241f','#6b6e66','#b8a98f'], image: '/images/products/pantalon-sastre.webp' },
  { id:4,  name:'Jersey de punto',     cat:'Punto',      gender:'Hombre', price:79,  badge:'Nuevo',  colors:['#b8a98f','#9c3b32','#3B4A3F'], image: '/images/products/jersey-de-punto.webp' },
  { id:5,  name:'Vestido midi',        cat:'Vestidos',   gender:'Mujer',  price:119, badge:'',       colors:['#1f221d','#7a5c3e'],           image: '/images/products/vestido-midi.webp' },
  { id:6,  name:'Gabardina',           cat:'Abrigos',    gender:'Mujer',  price:199, badge:'',       colors:['#b8a98f','#3B4A3F'],           image: '/images/products/gabardina.webp' },
  { id:7,  name:'Camiseta esencial',   cat:'Básicos',    gender:'Hombre', price:29,  badge:'',       colors:['#EDEBE3','#23241f','#3B4A3F'], image: '/images/products/camiseta-esencial.webp' },
  { id:8,  name:'Falda plisada',       cat:'Faldas',     gender:'Mujer',  price:69,  badge:'',       colors:['#23241f','#2e3a56'],           image: '/images/products/falda-plisada.webp' },
  { id:9,  name:'Blazer estructurado', cat:'Chaquetas',  gender:'Mujer',  price:159, badge:'Nuevo',  colors:['#3B4A3F','#23241f','#b8a98f'], image: '/images/products/blazer-estructurado.webp' },
  { id:10, name:'Bolso de piel',       cat:'Accesorios', gender:'Unisex', price:139, badge:'',       colors:['#7a5c3e','#23241f'],           image: '/images/products/bolso-de-piel.webp' },
  { id:11, name:'Zapatos derby',       cat:'Calzado',    gender:'Hombre', price:129, badge:'',       colors:['#23241f','#7a5c3e'],           image: '/images/products/zapatos-derby.webp' },
  { id:12, name:'Bufanda de lana',     cat:'Accesorios', gender:'Unisex', price:49,  badge:'Nuevo',  colors:['#9c3b32','#3B4A3F','#b8a98f'], image: '/images/products/bufanda-de-lana.webp' },
];


export { SIZES as SEED_SIZES } from '../lib/data';

/** Stock per size. Most sizes start with 8 units; a few are low or sold out to show those states. */
export function seedStock(productId: number, size: string): number {
  const special: Record<string, number> = { '1-M': 2, '5-XS': 0, '5-XL': 0, '9-XL': 0, '11-XS': 0 };
  return special[`${productId}-${size}`] ?? 8;
}
