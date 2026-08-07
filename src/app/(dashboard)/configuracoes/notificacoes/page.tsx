import { ChannelList } from "@/components/dashboard/ChannelList";
import { notificationChannels } from "@/server/data/team";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Notificações" };

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-base font-medium text-ink">Canais de notificação</h3>
        <p className="mt-1 text-sm text-muted">
          Escolha por onde a equipe recebe alertas quando um monitor muda de status.
        </p>
      </div>
      <ChannelList channels={notificationChannels} />
    </div>
  );
}
