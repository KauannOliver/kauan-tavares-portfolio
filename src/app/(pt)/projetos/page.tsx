import { Catalog, catalogMetadata } from "@/k1/catalog";
export const metadata = catalogMetadata("pt-BR");
export default function Page() { return <Catalog locale="pt-BR" />; }
