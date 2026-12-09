import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { formatDateJa, formatTimeJa, todayInTokyo } from "@/lib/date";
import { Card, DataTable, Pill, SectionHeading, Td, Th } from "@/components/ui";
import { LessonFlagBadges } from "@/components/lesson-flags";
import { AttendanceProgressBadge } from "@/components/attendance-progress";
import { DEMO_CLASSES, demoDashboard, demoLessons } from "../data";

export const metadata: Metadata = { title: "出欠管理" };

export default function DemoAttendance() {
  const today = todayInTokyo();
  const lessons = demoLessons(today);
  const dash = demoDashboard(today);

  return (
    <div className="space-y-6">
      <div className="pb-1">
        <p className="sf-kicker">Operations</p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-sf-ink">出欠管理</h1>
        <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-sf-body">
          日付を選んで、その日のレッスンの名簿を開きます。
        </p>
      </div>

      <Card className="p-5">
        <SectionHeading title={formatDateJa(today)} />
        <div className="mt-4">
          <DataTable>
            <thead>
              <tr>
                <Th>時刻</Th>
                <Th>クラス</Th>
                <Th>ルーム</Th>
                <Th>担当</Th>
                <Th>連絡・振替</Th>
                <Th>出欠</Th>
                <Th><span className="sr-only">開く</span></Th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((l, i) => {
                const c = DEMO_CLASSES[i];
                const d = dash.lessons[i];
                return (
                  <tr key={l.id}>
                    <Td className="sf-num whitespace-nowrap">
                      <Link href={`/demo/attendance/${l.id}`} className="block hover:underline">
                        <span className="block text-[14px] font-semibold text-sf-ink">{formatTimeJa(l.start_at)}</span>
                        <span className="block text-[12px] text-sf-muted">–{formatTimeJa(l.end_at)}</span>
                      </Link>
                    </Td>
                    <Td>
                      <Link href={`/demo/attendance/${l.id}`} className="block text-[14px] font-semibold text-sf-ink hover:underline">
                        {c.name}
                      </Link>
                    </Td>
                    <Td className="text-sf-body">{c.room}</Td>
                    <Td className="text-sf-body">{c.instructor}</Td>
                    <Td><LessonFlagBadges flags={d.flags} /></Td>
                    <Td>
                      {l.status === "canceled" ? (
                        <Pill tone="danger">休講</Pill>
                      ) : (
                        <AttendanceProgressBadge progress={d.progress} ended={d.ended} />
                      )}
                    </Td>
                    <Td align="right">
                      <Link
                        href={`/demo/attendance/${l.id}`}
                        aria-label="名簿を開く"
                        className="inline-flex size-8 items-center justify-center rounded-full text-sf-muted transition hover:bg-sf-bg hover:text-sf-ink"
                      >
                        <ChevronRight className="size-4" aria-hidden />
                      </Link>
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
