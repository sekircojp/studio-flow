import type { Metadata } from "next";
import { todayInTokyo } from "@/lib/date";
import { DashboardView } from "@/components/dashboard-view";
import { demoDashboard } from "./data";

export const metadata: Metadata = { title: "ダッシュボード" };

/** デモのダッシュボード。描画は本物と同じ部品、数字は固定 */
export default function DemoHome() {
  const today = todayInTokyo();
  return <DashboardView d={demoDashboard(today)} today={today} base="/demo" />;
}
