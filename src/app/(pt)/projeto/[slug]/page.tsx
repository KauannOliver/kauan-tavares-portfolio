import { Case, caseMetadata, caseParams } from "@/k1/case";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = caseParams;
export async function generateMetadata({ params }: Props) {
  return caseMetadata("pt-BR", (await params).slug);
}
export default async function Page({ params }: Props) {
  return <Case locale="pt-BR" slug={(await params).slug} />;
}
