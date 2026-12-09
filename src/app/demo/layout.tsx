import type { Metadata } from "next";
import Link from "next/link";
import { Eye, LogIn } from "lucide-react";
import { BrandLockup } from "@/components/brand-mark";
import { brandStyle } from "@/lib/brand";
import { APP_NAME } from "@/config/app";
import { DEMO_BRAND } from "./data";
import { DemoNav } from "./nav";

export const metadata: Metadata = {
  title: { default: "デモ", template: `%s | デモ | ${APP_NAME}` },
  robots: { index: false, follow: false },
};

/**
 * ログイン不要のデモ（/demo/*）
 *
 * 架空のスタジオの固定データで、本物と同じ画面部品を表示する。
 * DB にも認証にも触らない。押しても何も保存されない。
 * 見た目は管理画面（/admin）と同じ骨格にし、上に「デモ」の帯を出す。
 */
export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="sf-canvas flex min-h-full flex-1"
      style={brandStyle(DEMO_BRAND) as React.CSSProperties | undefined}
    >
      <aside className="sticky top-0 hidden h-screen w-[252px] shrink-0 flex-col bg-gradient-to-b from-sf-nav to-sf-nav-deep px-3.5 py-4 shadow-[inset_-1px_0_0_rgba(255,255,255,0.06)] lg:flex">
        <BrandLockup
          brand={DEMO_BRAND}
          size={26}
          maxWidth={196}
          className="rounded-xl bg-white px-3 py-2.5"
        />
        <div className="mt-3 rounded-xl border border-white/6 bg-white/[0.045] px-3 py-2.5">
          <span className="block text-[13px] font-semibold text-sf-nav-ink">栄スタジオ</span>
          <span className="block text-[11px] text-sf-nav-muted">メインスタジオ</span>
        </div>
        <div className="mt-6 flex-1">
          <DemoNav />
        </div>
        <p className="px-3 pt-4 text-[10px] font-medium tracking-[0.12em] text-sf-nav-muted/60">
          {APP_NAME}
        </p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-3 bg-sf-nav px-4 py-2 text-[12px] text-sf-nav-ink sm:px-8">
          <Eye className="size-4 shrink-0 text-sf-accent" aria-hidden />
          <span className="min-w-0 flex-1">
            <strong className="font-semibold">デモ画面</strong>
            。架空のスタジオのデータです。押しても保存されません。
          </span>
          <Link
            href="/login"
            className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 font-medium transition hover:bg-white/20"
          >
            <LogIn className="size-3.5" aria-hidden />
            ログイン
          </Link>
        </div>

        <header className="sf-glass sticky top-0 z-20 flex items-center gap-3 border-b border-sf-border/70 px-4 py-3 sm:px-8 lg:hidden">
          <BrandLockup
            brand={DEMO_BRAND}
            size={26}
            maxWidth={160}
            nameClassName="text-sm font-bold text-sf-ink"
          />
        </header>

        {/* 狭い幅ではサイドバーが無いので、上にタブを出す */}
        <div className="border-b border-sf-border/70 bg-sf-nav px-2 py-2 lg:hidden">
          <DemoNav />
        </div>

        <main className="sf-enter mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-6 sm:px-8 sm:pt-8">
          {children}
        </main>
      </div>
    </div>
  );
}
