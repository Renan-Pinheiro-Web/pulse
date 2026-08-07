"use client";

import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input, Select } from "@/components/ui/Input";
import { ROLE_LABELS } from "@/lib/constants";
import { inviteSchema, type InviteValues } from "@/lib/invite-schema";
import { TEAM_ROLES } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function InviteForm() {
  const [invited, setInvited] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InviteValues>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { role: "membro" },
  });

  useEffect(() => {
    if (!invited) return;
    const timer = setTimeout(() => setInvited(""), 3000);
    return () => clearTimeout(timer);
  }, [invited]);

  const onSubmit = async (values: InviteValues) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    setInvited(values.email);
    reset({ email: "", role: "membro" });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 border border-line bg-panel p-5" noValidate>
      <div>
        <h3 className="font-display text-base font-medium text-ink">Convidar pessoa</h3>
        <p className="mt-1 text-sm text-muted">O convite é enviado por e-mail com acesso ao painel.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <Field label="E-mail" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" placeholder="pessoa@empresa.com" {...register("email")} />
        </Field>

        <Field label="Papel" htmlFor="role">
          <Select id="role" {...register("role")}>
            {TEAM_ROLES.map((role) => (
              <option key={role} value={role}>
                {ROLE_LABELS[role]}
              </option>
            ))}
          </Select>
        </Field>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Enviando" : "Enviar convite"}
        </Button>
      </div>

      {invited ? (
        <p role="status" className="flex items-center gap-1.5 text-sm text-pulse">
          <Check className="size-4" aria-hidden />
          Convite enviado para {invited}
        </p>
      ) : null}
    </form>
  );
}
