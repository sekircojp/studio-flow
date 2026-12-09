import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { formatYen, todayInTokyo } from "@/lib/date";
import { fetchDashboard } from "@/lib/dashboard";
import { DashboardView } from "@/components/dashboard-view";

export const metadata: Metadata = { title: "ダッシュボード" };

/**
 * ダッシュボード
 *
 * 数字は lib/dashboard.ts が作り、描画は components/dashboard-view.tsx。
 * デモ（/demo）も同じ描画を使う。
 */
export default async function AdminHome() {
  const { membership } = await requireAdmin();
  const supabase = await createClient();
  const today = todayInTokyo();
  const d = await fetchDashboard(supabase, membership.organizationId, today, formatYen);
  return <DashboardView d={d} today={today} base="/admin" />;
}
