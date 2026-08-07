import { TEAM_ROLES } from "@/types";
import { z } from "zod";

export const inviteSchema = z.object({
  email: z.string().email("Informe um e-mail válido"),
  role: z.enum(TEAM_ROLES),
});

export type InviteValues = z.infer<typeof inviteSchema>;
