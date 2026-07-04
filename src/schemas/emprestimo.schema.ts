import { z } from "zod"

export const createBodySchema = z.object({
    livroId: z.uuid(),
    usuarioId: z.uuid()
})

export const createEmprestimoSchema = z.object({
    body: createBodySchema
})

export const devolucaoEmprestimoSchema = z.object({
    params: z.object({
        id: z.uuid()
    })
})

export const findAllByUserIdEmprestimoSchema = z.object({
    params: z.object({
        id: z.uuid()
    })
})

export const findByIdEmprestimoSchema = z.object({
    params: z.object({
        id: z.uuid()
    })
})