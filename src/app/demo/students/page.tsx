import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Plus, Search } from "lucide-react";
import { statusLabel, statusTone } from "@/lib/students";
import {
  Card,
  DataTable,
  Pill,
  SectionHeading,
  Td,
  Th,
  primaryButtonClass,
  type PillTone,
} from "@/components/ui";
import { DEMO_STUDENTS } from "../data";

export const metadata: Metadata = { title: "生徒・保護者" };

export default function DemoStudents() {
  const counts = ["trial", "active", "suspended_billed", "withdrawn"].map((v) => ({
    value: v,
    label: statusLabel(v),
    count: DEMO_STUDENTS.filter((s) => s.status === v).length,
  }));

  return (
    <div className="space-y-6">
      <div className="pb-1">
        <p className="sf-kicker">Members</p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-sf-ink">生徒・保護者</h1>
        <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-sf-body">
          生徒は必ず世帯に属します。世帯は兄弟割の判定単位なので、兄弟は同じ世帯に入れてください。
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {counts.map((c) => (
          <div key={c.value} className="rounded-xl border border-sf-border bg-sf-card px-3 py-2">
            <p className="text-[12px] text-sf-muted">{c.label}</p>
            <p className="sf-num text-lg font-bold text-sf-ink">{c.count}</p>
          </div>
        ))}
      </div>

      <div>
        <button type="button" className={primaryButtonClass} title="デモでは登録できません">
          <Plus className="size-4" aria-hidden />
          生徒を追加
        </button>
      </div>

      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading title={`生徒（${DEMO_STUDENTS.length}）`} />
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-sf-muted" aria-hidden />
            <input
              type="search"
              placeholder="名前・ふりがな"
              className="w-48 rounded-lg border border-sf-border-strong/90 bg-white py-1.5 pl-8 pr-2 text-[13px] text-sf-ink outline-none"
              readOnly
            />
          </div>
        </div>
        <div className="mt-4">
          <DataTable>
            <thead>
              <tr>
                <Th>生徒</Th>
                <Th>状態</Th>
                <Th>年齢・学年</Th>
                <Th>世帯</Th>
                <Th>保護者</Th>
                <Th><span className="sr-only">開く</span></Th>
              </tr>
            </thead>
            <tbody>
              {DEMO_STUDENTS.map((s) => (
                <tr key={s.id}>
                  <Td>
                    <span className="block text-[14px] font-semibold text-sf-ink">{s.name}</span>
                    <span className="block text-[12px] text-sf-muted">{s.kana}</span>
                  </Td>
                  <Td>
                    <Pill tone={statusTone(s.status) as PillTone}>{statusLabel(s.status)}</Pill>
                  </Td>
                  <Td className="whitespace-nowrap text-sf-body">
                    {s.age}歳<span className="ml-1.5">{s.grade}</span>
                  </Td>
                  <Td className="text-sf-body">{s.household}</Td>
                  <Td className="text-sf-body">{s.guardian}</Td>
                  <Td align="right">
                    <Link
                      href="/demo/students"
                      aria-label={`${s.name} を開く`}
                      className="inline-flex size-8 items-center justify-center rounded-full text-sf-muted transition hover:bg-sf-bg hover:text-sf-ink"
                    >
                      <ChevronRight className="size-4" aria-hidden />
                    </Link>
                  </Td>
                </tr>
              ))}
            </tbody>
          </DataTable>
        </div>
      </Card>
    </div>
  );
}
