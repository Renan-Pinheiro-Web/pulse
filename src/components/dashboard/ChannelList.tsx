"use client";

import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { CHANNEL_LABELS } from "@/lib/constants";
import type { NotificationChannel } from "@/types";
import { useState } from "react";

export function ChannelList({ channels }: { channels: NotificationChannel[] }) {
  const [state, setState] = useState(channels);

  const toggle = (id: string) => {
    setState((current) =>
      current.map((channel) =>
        channel.id === id ? { ...channel, enabled: !channel.enabled } : channel,
      ),
    );
  };

  return (
    <ul className="divide-y divide-line border border-line bg-panel">
      {state.map((channel) => (
        <li key={channel.id} className="flex items-center justify-between gap-4 p-4">
          <div className="flex items-center gap-3">
            <Badge>{CHANNEL_LABELS[channel.type]}</Badge>
            <span className="font-mono text-sm text-ink">{channel.target}</span>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={channel.enabled}
            aria-label={`${channel.enabled ? "Desativar" : "Ativar"} ${channel.target}`}
            onClick={() => toggle(channel.id)}
            className={cn(
              "relative h-6 w-11 rounded-full border transition-colors",
              channel.enabled ? "border-pulse bg-pulse-soft" : "border-line-strong bg-panel-raised",
            )}
          >
            <span
              className={cn(
                "absolute top-1/2 size-4 -translate-y-1/2 rounded-full transition-all",
                channel.enabled ? "left-6 bg-pulse" : "left-1 bg-muted",
              )}
            />
          </button>
        </li>
      ))}
    </ul>
  );
}
