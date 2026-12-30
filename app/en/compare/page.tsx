import type { Metadata } from "next";
import PolicyDashboard from "@/components/PolicyDashboard";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({locale:"en",koPath:"/compare",title:"Digital legacy policy comparison",description:"Compare documented digital legacy features across services."});
export default function ComparePage(){return <PolicyDashboard locale="en"/>;}
