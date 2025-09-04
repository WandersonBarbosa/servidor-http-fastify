import {z}  from 'Zod'

const envSchema =z.object({
    PORT:z.coerce.number().default(3000),
    HOST: z.string().default("0.0.0.0"),
    JWT_SECRET:z.string(),
    DATABASE_URL: z.string().url().startsWith('postgresql://')
    
})

export const env = envSchema.parse(process.env)