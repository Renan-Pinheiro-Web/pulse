"use client";

import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { PulseLine } from "@/components/status/PulseLine";
import { DEMO_CREDENTIALS } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setPending(true);

    const response = await fetch("/api/sessao", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setError(data.error ?? "Não foi possível entrar");
      setPending(false);
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <div className="console-grid flex min-h-dvh items-center justify-center bg-void p-5">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-5 border border-line bg-panel p-6">
        <div className="space-y-3">
          <PulseLine tone="pulse" className="h-10" />
          <div className="space-y-1">
            <p className="tag">Pulso</p>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">Entrar</h1>
          </div>
        </div>

        <Field label="E-mail" htmlFor="email">
          <Input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>

        <Field label="Senha" htmlFor="password">
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>

        {error ? (
          <p role="alert" className="bg-coral-soft p-3 text-sm text-coral">
            {error}
          </p>
        ) : null}

        <Button type="submit" block size="lg" disabled={pending}>
          {pending ? "Entrando" : "Entrar"}
        </Button>

        <p className="bg-panel-raised p-3 font-mono text-xs text-muted">
          Acesso de demonstração preenchido automaticamente.
        </p>
      </form>
    </div>
  );
}
