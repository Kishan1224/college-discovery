import { z } from "zod";
export const loginSchema=z.object({email:z.string().email(),password:z.string().min(6)});
export const registerSchema=z.object({name:z.string().min(2),email:z.string().email(),password:z.string().min(8),confirmPassword:z.string().min(8),terms:z.boolean()}).refine(v=>v.terms,{message:"Accept terms to continue",path:["terms"]}).refine(v=>v.password===v.confirmPassword,{message:"Passwords must match",path:["confirmPassword"]});
