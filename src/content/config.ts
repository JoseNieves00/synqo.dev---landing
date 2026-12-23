import { defineCollection, z } from 'astro:content';

const productos = defineCollection({
  type: 'data',
  schema: z.object({
    nombre: z.string(),
    resumen: z.string(),
    situacion: z.string().optional(), // el problema que resuelve, en palabras del cliente
    ilustracion: z.enum(['web', 'chat']).optional(), // animación de la tarjeta
    imagen: z.string().optional(), // o una imagen en public/
    pagina: z.string().optional(), // ruta de su página de servicio
    incluye: z.array(z.string()).default([]),
    precioDesde: z.string().optional(), // ej. "$670.000 COP". Vacío = no se muestra
    orden: z.number().default(99),
    publicado: z.boolean().default(false),
  }),
});

const proyectos = defineCollection({
  type: 'data',
  schema: z.object({
    nombre: z.string(),
    resumen: z.string(),
    enlace: z.string().url().optional(),
    imagen: z.string().optional(), // ej. "/proyectos/mi-sitio.webp"
    orden: z.number().default(99),
    autorizado: z.boolean().default(false), // el cliente aprobó mostrarlo
    publicado: z.boolean().default(false),
  }),
});

export const collections = { productos, proyectos };
