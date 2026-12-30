import type { Metadata } from "next";
import PolicyDashboard from "@/components/PolicyDashboard";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({locale:"ko",koPath:"/compare",title:"디지털 유산 정책 비교",description:"회사별 디지털 유산 지원 범위와 공통 기능을 한눈에 비교합니다."});
export default function ComparePage(){return <PolicyDashboard locale="ko"/>;}
