import type { Metadata } from "next";
import { CalendarDays, CalendarHeart, CalendarX2, FileText, MapPin, MessageSquareOff, Repeat, Wallet } from "lucide-react";
import { formatDateJa, formatTimeJa, formatYen, todayInTokyo } from "@/lib/date";
import { BrandLockup } from "@/components/brand-mark";
import { Card, SectionHeading } from "@/components/ui";
import { POWERED_BY } from "@/config/app";
import { DEMO_BRAND, demoShiftDate } from "../data";

export const metadata: Metadata = { title: "保護者の画面" };

/**
 * 保護者のマイページを、スマートフォンの枠に入れて見せる
 *
 * 本物（/my）はログインが要るので、同じ見た目をここで再現する。
 */
export default function DemoMy() {
  const today = todayInTokyo();
  const rows = [0, 7, 14, 21, 28].map((d, i) => {
    const date = demoShiftDate(today, d);
    return {
      date,
      start: new Date(`${date}T16:00:00+09:00`).toISOString(),
      end: new Date(`${date}T17:00:00+09:00`).toISOString(),
      className: "KIDS HIPHOP 初級",
      room: "Aスタジオ",
      canceled: i === 2,
      absent: i === 1,
      transfer: i === 3,
    };
  });

  return (
    <div className="space-y-6">
      <div className="pb-1">
        <p className="sf-kicker">Parent</p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-sf-ink">保護者の画面</h1>
        <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-sf-body">
          保護者はスマートフォンで開きます。パスワードは無く、メールのコードで一度入れば
          同じ端末ではそのまま使えます。子どもの予定・休講・振替・月謝が1か所で分かります。
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Phone title="スケジュール">
          <div className="flex gap-2">
            <span className="rounded-full bg-sf-accent px-3.5 py-1.5 text-[13px] font-medium text-sf-accent-ink">佐藤 ひなた</span>
            <span className="rounded-full border border-sf-border bg-sf-card px-3.5 py-1.5 text-[13px] text-sf-body">佐藤 そうた</span>
          </div>
          <div className="mt-4">
            <p className="sf-kicker">Schedule</p>
            <h2 className="mt-1 text-xl font-bold text-sf-ink">佐藤 ひなた さんの予定</h2>
          </div>
          <Card className="mt-4 p-4">
            <SectionHeading title="これからのレッスン" />
            <ul className="mt-4 divide-y divide-sf-border rounded-xl border border-sf-border">
              {rows.map((l) => (
                <li key={l.date} className={`flex items-center gap-3 px-3 py-3 ${l.canceled ? "bg-sf-danger/5" : ""}`}>
                  <span className="sf-num w-20 shrink-0 text-[13px] text-sf-body">
                    {formatDateJa(l.date).replace(/^\d+年/, "")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium leading-snug text-sf-ink">{l.className}</span>
                    <span className="sf-num mt-0.5 flex flex-wrap items-center gap-x-3 text-[12px] text-sf-muted">
                      <span>{formatTimeJa(l.start)}–{formatTimeJa(l.end)}</span>
                      <span className="flex items-center gap-1"><MapPin className="size-3" aria-hidden />{l.room}</span>
                    </span>
                  </span>
                  {l.transfer && !l.canceled && (
                    <span className="flex shrink-0 items-center gap-1 rounded-md bg-sf-accent/12 px-2 py-1 text-[12px] font-medium text-sf-accent">
                      <Repeat className="size-3" aria-hidden />振替
                    </span>
                  )}
                  {l.canceled ? (
                    <span className="flex shrink-0 items-center gap-1 rounded-md bg-sf-danger/10 px-2 py-1 text-[12px] font-medium text-sf-danger">
                      <CalendarX2 className="size-3" aria-hidden />休講
                    </span>
                  ) : l.absent ? (
                    <span className="flex shrink-0 items-center gap-1 rounded-md bg-sf-ink/6 px-2 py-1 text-[12px] font-medium text-sf-body">
                      <MessageSquareOff className="size-3" aria-hidden />欠席連絡済み
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-lg border border-sf-border-strong/90 bg-white px-2.5 py-1.5 text-[12px] font-medium text-sf-body">
                      欠席を連絡
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        </Phone>

        <Phone title="月謝">
          <div>
            <p className="sf-kicker">Billing</p>
            <h2 className="mt-1 text-xl font-bold text-sf-ink">佐藤 ひなた さんの月謝</h2>
          </div>
          <Card className="mt-4 p-4">
            <SectionHeading title="請求の履歴" />
            <ul className="mt-4 space-y-3">
              {[0, 1, 2].map((m) => {
                const d = new Date(today + "T00:00:00Z");
                d.setUTCMonth(d.getUTCMonth() - m);
                const label = `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月`;
                const paid = m > 0;
                return (
                  <li key={m} className="rounded-xl border border-sf-border p-4">
                    <p className="text-[14px] font-semibold text-sf-ink">{label}</p>
                    <p className="sf-num mt-1 text-2xl font-bold text-sf-ink">{formatYen(8800)}</p>
                    <p className="sf-num mt-1 text-[12px] text-sf-muted">内消費税 {formatYen(800)}・お支払期限 {label}27日</p>
                    <p className={`mt-2 text-[13px] font-medium ${paid ? "text-sf-ok" : "text-sf-warn"}`}>
                      {paid ? `入金済み（${label}5日 現金）` : `未納 ${formatYen(8800)}`}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Card>
        </Phone>
      </div>
    </div>
  );
}

function Phone({ title, children }: { title: string; children: React.ReactNode }) {
  const tabs = [
    { label: "スケジュール", icon: CalendarDays, active: title === "スケジュール" },
    { label: "欠席・振替", icon: Repeat, active: false },
    { label: "発表会", icon: CalendarHeart, active: false },
    { label: "月謝", icon: Wallet, active: title === "月謝" },
    { label: "規約", icon: FileText, active: false },
  ];
  return (
    <div className="mx-auto w-full max-w-[400px] overflow-hidden rounded-[2rem] border-[6px] border-sf-nav-deep bg-sf-bg shadow-float">
      <div className="flex items-center gap-2.5 border-b border-sf-border/70 bg-sf-card px-4 py-3">
        <BrandLockup brand={DEMO_BRAND} size={26} maxWidth={168} nameClassName="text-[15px] font-bold text-sf-ink" className="flex-1" />
        <span className="rounded-full border border-sf-border/80 px-3 py-1.5 text-[12px] text-sf-body">ログアウト</span>
      </div>
      <div className="h-[560px] overflow-y-auto px-4 py-5">{children}</div>
      <div className="border-t border-sf-border/70 bg-sf-card">
        <ul className="flex">
          {tabs.map((t) => (
            <li key={t.label} className="flex-1">
              <span className={`relative flex flex-col items-center gap-1 py-2.5 text-[11px] ${t.active ? "font-semibold text-sf-accent" : "text-sf-body"}`}>
                {t.active && <span className="absolute top-0 h-[2px] w-8 rounded-b-full bg-sf-accent" aria-hidden />}
                <t.icon className="size-5" aria-hidden />
                {t.label}
              </span>
            </li>
          ))}
        </ul>
        <p className="pb-2 text-center text-[9.5px] tracking-[0.08em] text-sf-muted/80">{POWERED_BY}</p>
      </div>
    </div>
  );
}
