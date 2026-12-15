import { SiteLayout } from "@/k1/layout";
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="pt-BR">{children}</SiteLayout>;
}
