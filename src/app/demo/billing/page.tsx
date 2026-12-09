import type { Metadata } from "next";
import { FileText, ReceiptText, Wallet } from "lucide-react";
import { formatShortDateJa, formatYen, todayInTokyo } from "@/lib/date";
import { billingMonthLabel, invoiceStatusLabel, invoiceStatusTone } from "@/lib/billing";
import {
  Card,
  DataTable,
  Hero,
  Pill,
  SectionHeading,
  Td,
  Th,
  primaryButtonClass,
  type PillTone,
} from "@/components/ui";
import { DEMO_STUDENTS, demoInvoices } from "../data";

export const metadata: Metadata = { title: "月謝・請求" };

export default function DemoBilling() {
  const today = todayInTokyo();
  const month = `${today.slice(0, 7)}-01`;
  const invoices = demoInvoices(today);
  const nameOf = (id: string) => DEMO_STUDENTS.find((s) => s.id === id)?.name ?? "—";

  const billed = invoices.reduce((s, i) => s + i.total, 0);
  const collected = invoices.reduce((s, i) => s + Math.min(i.paid, i.total), 0);
  const unpaid = invoices.filter((i) => i.status !== "paid");
  const unpaidAmount = unpaid.reduce((s, i) => s + (i.total - i.paid), 0);
  const rate = Math.round((collected / billed) * 1000) / 10;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-1">
        <div>
          <p className="sf-kicker">Finance</p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-sf-ink">月謝・請求</h1>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-sf-body">
            誰から受け取ったか、受け取っていないかを一覧で確認します。現金の回収だけでも運用が完結します。
          </p>
        </div>
      </div>

      <Hero>
        <p className="sf-kicker text-sf-nav-muted">{billingMonthLabel(month)}の月謝</p>
        <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2">
          <p className="sf-num text-3xl font-bold">{formatYen(collected)}</p>
          <p className="sf-num text-sf-nav-muted">/ {formatYen(billed)}</p>
        </div>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/12">
          <div className="h-full rounded-full bg-sf-ok" style={{ width: `${rate}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-[12px]">
          <span className="text-sf-ok">回収率 {rate}%</span>
          <span className="text-sf-nav-muted">請求 {invoices.length} 件 / 対象 {invoices.length} 名</span>
          <span className="rounded-lg bg-white/10 px-2.5 py-1">
            未納 {unpaid.length} 名 {formatYen(unpaidAmount)}
          </span>
        </div>
      </Hero>

      <Card className="p-5">
        <SectionHeading title={`${billingMonthLabel(month)}の請求（${invoices.length}）`} />
        <div className="mt-4">
          <DataTable>
            <thead>
              <tr>
                <Th>生徒</Th>
                <Th>状態</Th>
                <Th align="right">請求額</Th>
                <Th align="right">入金</Th>
                <Th align="right">残額</Th>
                <Th>支払期限</Th>
                <Th align="right">操作</Th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((i) => {
                const remaining = Math.max(i.total - i.paid, 0);
                return (
                  <tr key={i.id}>
                    <Td>
                      <span className="block text-[14px] font-semibold text-sf-ink">{nameOf(i.studentId)}</span>
                      {i.discount > 0 && (
                        <span className="sf-num block text-[12px] text-sf-muted">割引 {formatYen(i.discount)}（兄弟割）</span>
                      )}
                    </Td>
                    <Td>
                      <Pill tone={invoiceStatusTone(i.status) as PillTone}>{invoiceStatusLabel(i.status)}</Pill>
                    </Td>
                    <Td align="right" className="sf-num whitespace-nowrap text-sf-ink">
                      {formatYen(i.total)}
                      <span className="block text-[12px] font-normal text-sf-muted">内消費税 {formatYen(i.tax)}</span>
                    </Td>
                    <Td align="right" className="sf-num whitespace-nowrap text-sf-body">
                      {i.paid > 0 ? formatYen(i.paid) : "—"}
                    </Td>
                    <Td
                      align="right"
                      className={`sf-num whitespace-nowrap text-[14px] font-bold ${remaining > 0 ? "text-sf-warn" : "text-sf-ok"}`}
                    >
                      {formatYen(remaining)}
                    </Td>
                    <Td className="sf-num whitespace-nowrap text-sf-body">{formatShortDateJa(i.dueDate)}</Td>
                    <Td align="right">
                      <span className="flex items-center justify-end gap-1">
                        {remaining > 0 && (
                          <button
                            type="button"
                            title="デモでは登録できません"
                            className={`${primaryButtonClass} px-3 py-1.5 text-[13px]`}
                          >
                            <Wallet className="size-3.5" aria-hidden />
                            入金を登録
                          </button>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] text-sf-muted">
                          <FileText className="size-3.5" aria-hidden />
                          請求書
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] text-sf-muted">
                          <ReceiptText className="size-3.5" aria-hidden />
                          領収書
                        </span>
                      </span>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </DataTable>
        </div>
      </Card>
    </div>
  );
}
