import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-void px-6 text-center">
      <p className="tag">Erro 404</p>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
        Página não encontrada
      </h1>
      <p className="max-w-sm text-sm text-muted">
        O endereço acessado não existe ou o recurso foi movido.
      </p>
      <Button asChild>
        <Link href="/">Voltar ao painel</Link>
      </Button>
    </div>
  );
}
