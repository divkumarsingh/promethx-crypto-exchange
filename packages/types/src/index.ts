import {z} from "zod";

export const UserSignupSchema = z.object({
    username: z.email(),
    password: z.string().max(20).min(4),
    name: z.string().max(15).min(4)
})

export const UserSigninSchema = z.object({
    username: z.email(),
    password: z.string().max(20).min(4)
})