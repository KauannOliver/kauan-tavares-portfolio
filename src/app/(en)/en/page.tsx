import { Home, homeMetadata } from "@/k1/home";
export const metadata = homeMetadata("en");
export default function Page() { return <Home locale="en" />; }
