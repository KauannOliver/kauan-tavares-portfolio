import { Catalog, catalogMetadata } from "@/k1/catalog";
export const metadata = catalogMetadata("en");
export default function Page() { return <Catalog locale="en" />; }
