import { Container } from "@/components/layout/Container";
import { PageHeading } from "@/components/layout/PageHeading";
import { SettingsTabs } from "@/components/dashboard/SettingsTabs";

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Container className="space-y-6 py-8">
      <PageHeading eyebrow="Configurações" title="Configurações da conta" />
      <SettingsTabs />
      <div className="pt-2">{children}</div>
    </Container>
  );
}
