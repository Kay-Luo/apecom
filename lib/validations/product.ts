import { z } from 'zod'

export const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  slug: z.string().min(1, 'Slug is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be positive'),
  comparePrice: z.number().positive().optional(),
  categoryId: z.string().optional(),
  images: z.array(z.string()).default([]),
  stock: z.number().int().nonnegative('Stock must be non-negative').default(0),
  isActive: z.boolean().default(true),
})

export type ProductInput = z.infer<typeof productSchema>
