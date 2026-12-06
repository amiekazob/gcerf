import { personSchema } from "@/content/schema";

export const people = personSchema.array().parse([]);
