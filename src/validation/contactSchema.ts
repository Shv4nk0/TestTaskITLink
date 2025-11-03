import { ContactType } from "@/store/slices/contactSlice";
import z from "zod";

export type ContactForm = z.infer<typeof contactSchema>;
const phoneRegex = /^(\+?\d{1,3}[- ]?)?\d{7,15}$/;

export const contactSchema = z.object({
	type: z.nativeEnum(ContactType),
	phoneNumber: z
		.string()
		.regex(
			phoneRegex,
			"Введите корректный номер телефона (7–15 цифр, допускается +)"
		),
	name: z.string().min(2, "Минимум 2 символа"),
	description: z.string().optional(),
});
