import { z } from 'zod';
import { SIZES } from '@/lib/data';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre').max(80),
  email: z.string().trim().toLowerCase().email('Correo no válido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres').max(128),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Correo no válido'),
  password: z.string().min(1, 'Escribe tu contraseña'),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre').max(80),
});

export const shippingSchema = z.object({
  email: z.string().trim().toLowerCase().email('Correo no válido'),
  firstName: z.string().trim().min(1, 'Obligatorio').max(80),
  lastName: z.string().trim().min(1, 'Obligatorio').max(80),
  address: z.string().trim().min(3, 'Obligatorio').max(200),
  city: z.string().trim().min(1, 'Obligatorio').max(80),
  postalCode: z.string().trim().min(3, 'Obligatorio').max(12),
  country: z.string().trim().min(2, 'Obligatorio').max(60),
});

/** Only ids, sizes and quantities come from the browser: prices are always read from the database. */
export const orderSchema = z.object({
  items: z
    .array(z.object({
      productId: z.number().int().positive(),
      size: z.enum(SIZES),
      quantity: z.number().int().min(1).max(10),
    }))
    .min(1, 'El carrito está vacío')
    .max(50),
  shipping: shippingSchema,
});


export type OrderInput = z.infer<typeof orderSchema>;

/** First validation message per field, for showing errors next to the inputs. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join('.');
    out[key] ??= issue.message;
  }
  return out;
}
