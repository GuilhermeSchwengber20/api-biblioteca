import { z } from "zod";

export const createBodySchema = z.object({
    titulo: z.string().min(3, "Livro precisamter no minimo 3 caracteres"),
    autor: z.string().min(3, "O Autor precisa ter no minimo 3 caracteres"),
    ISBN: z.string(),
    quantidadeDisponivel: z.number().min(0)
})

export const createLivroSchema = z.object({
    body: createBodySchema,
});


export const updateBodySchema = z.object({
    titulo: z.string().min(3, "Livro precisamter no minimo 3 caracteres"),
    autor: z.string().min(3, "O Autor precisa ter no minimo 3 caracteres"),
    ISBN: z.string(),
})

export const updateLivroSchema = z.object({
    params: z.object({
        id: z.uuid()
    }),
    body: updateBodySchema
})

export const deleteLivroSchema = z.object({
    params: z.object({
        id: z.uuid()
    })
})

export const findByIdLivroSchema = z.object({
    params: z.object({
        id: z.uuid()
    })
})