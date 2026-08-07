import { InviteForm } from "@/components/dashboard/InviteForm";
import { Badge } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { ROLE_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { teamMembers } from "@/server/data/team";
import type { TeamMember } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Equipe" };

const COLUMNS: Array<Column<TeamMember>> = [
  {
    key: "name",
    header: "Membro",
    render: (member) => (
      <div>
        <p className="text-sm text-ink">{member.name}</p>
        <p className="font-mono text-xs text-muted">{member.email}</p>
      </div>
    ),
  },
  {
    key: "role",
    header: "Papel",
    render: (member) => (
      <Badge tone={member.role === "admin" ? "pulse" : "neutral"}>{ROLE_LABELS[member.role]}</Badge>
    ),
  },
  {
    key: "joined",
    header: "Entrou em",
    align: "right",
    render: (member) => <span className="font-mono text-xs text-muted">{formatDate(member.joinedAt)}</span>,
  },
];

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <InviteForm />
      <div className="space-y-3">
        <h3 className="font-display text-base font-medium text-ink">
          {teamMembers.length} pessoas no time
        </h3>
        <DataTable data={teamMembers} columns={COLUMNS} getRowKey={(member) => member.id} caption="Equipe" />
      </div>
    </div>
  );
}
