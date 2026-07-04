import { z } from "zod";

export const createBodySchema = z.object({
    nome: z.string().min(3),
    email: z.string().includes("@").min(3)
})

export const createUsuarioSchema = z.object({
    body: createBodySchema
})

export const updateBodySchema = z.object({
    nome: z.string(),
    email: z.string().includes("@").min(3)
})

export const updateUsuarioSchema = z.object({
    body: updateBodySchema,
    params: z.object({
        id: z.uuid()
    }),
})

export const deleteUsuarioSchema = z.object({
    params: z.object({
        id: z.uuid()
    })
})

export const findByIdUsuarioSchema = z.object({
    params: z.object({
        id: z.uuid()
    })
})