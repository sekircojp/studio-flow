"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CheckSquare,
  LayoutDashboard,
  Smartphone,
  Users,
  Wallet,
} from "lucide-react";

/**
 * デモ用のメニュー
 *
 * 本物のメニュー（admin-nav.tsx）と同じ見た目で、用意してある画面だけを並べる。
 * 本物は /admin へのリンクを持つのでそのままは使えない。
 */
const ITEMS = [
  { href: "/demo", label: "ダッシュボード", icon: LayoutDashboard },
  { href: "/demo/students", label: "生徒・保護者", icon: Users },
  { href: "/demo/attendance", label: "出欠管理", icon: CheckSquare },
  { href: "/demo/billing", label: "月謝・請求", icon: Wallet },
  { href: "/demo/my", label: "保護者の画面", icon: Smartphone },
];

export function DemoNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="space-y-px" aria-label="デモのメニュー">
      {ITEMS.map((item) => {
        const active =
          item.href === "/demo" ? pathname === "/demo" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] transition duration-150 ${
              active
                ? "bg-white/[0.09] font-semibold text-sf-nav-ink"
                : "text-sf-nav-muted hover:bg-white/[0.05] hover:text-sf-nav-ink"
            }`}
          >
            {active && (
              <span
                className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-sf-accent"
                aria-hidden
              />
            )}
            <item.icon className={`size-4 shrink-0 ${active ? "text-sf-accent" : ""}`} aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
