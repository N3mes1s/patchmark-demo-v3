import { z } from "zod";

export const NameSchema = z.string().min(1, "name must not be empty");

export const UserSchema = z.object({
  name: NameSchema,
});

export function parseUser(input: unknown) {
  const result = UserSchema.safeParse(input);
  if (result.success) {
    return { ok: true as const, value: result.data };
  }

  // zod 3 exposed this alias; zod 4 removed it in favor of `.issues`.
  return {
    ok: false as const,
    messages: result.error.errors.map((issue) => issue.message),
  };
}
