"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Users } from "lucide-react";
import { formatDateJa, formatTimeJa, todayInTokyo } from "@/lib/date";
import { AttendanceSheet, type ConfirmResult } from "@/components/attendance-sheet";
import type { AttendanceResult, AttendanceStatus } from "@/components/roster";
import { Card, SectionHeading } from "@/components/ui";
import {
  DEMO_CLASSES,
  demoInitialMarks,
  demoLessons,
  demoNotified,
  demoRoster,
} from "../../data";

/**
 * デモの出欠名簿
 *
 * 本物と同じ部品（AttendanceSheet）を使い、保存だけを画面の中で済ませる。
 * ページを開き直すと元に戻る。
 */
export default function DemoLessonPage() {
  const { id } = useParams<{ id: string }>();
  const today = todayInTokyo();
  const lessons = demoLessons(today);
  const index = Math.max(0, lessons.findIndex((l) => l.id === id));
  const lesson = lessons[index];
  const klass = DEMO_CLASSES[index];
  const rows = demoRoster(lesson.id);
  const initial = demoInitialMarks(lesson.id);
  const notified = demoNotified(lesson.id);
  const canceled = lesson.status === "canceled";

  // 少し待ってから成功を返す。保存中の表示が見えるように
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const record = async (): Promise<AttendanceResult> => {
    await wait(350);
    return { ok: true };
  };
  const confirm = async (): Promise<ConfirmResult> => {
    await wait(500);
    const marks: Record<string, AttendanceStatus> = {};
    let saved = 0;
    for (const r of rows) {
      marks[r.id] = notified.includes(r.id) ? "absent" : "present";
      saved += 1;
    }
    return { ok: true, saved, marks };
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/demo/attendance"
          className="inline-flex items-center gap-1 text-[12px] text-sf-muted hover:text-sf-ink"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          {formatDateJa(today)}のレッスン
        </Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-sf-ink">{klass.name}</h1>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-sf-body">
          <span className="sf-num">
            {formatDateJa(today)} {formatTimeJa(lesson.start_at)}–{formatTimeJa(lesson.end_at)}
          </span>
          <span>{klass.room}</span>
          <span>{klass.instructor}</span>
          <span className="flex items-center gap-1 text-sf-muted">
            <Users className="size-3.5" aria-hidden />
            名簿 {rows.length}
          </span>
        </p>
      </div>

      {canceled && (
        <p className="rounded-xl bg-sf-danger/10 px-4 py-3 text-[13px] text-sf-ink">
          この回は休講です。保護者のカレンダーにも休講として表示されます。
        </p>
      )}

      <Card className="p-4 sm:p-5">
        <SectionHeading title={`名簿（${rows.length}）`} />
        <div className="mt-4">
          <AttendanceSheet
            lessonId={lesson.id}
            rows={rows}
            initial={initial}
            notified={notified}
            disabled={canceled}
            record={record}
            confirm={confirm}
          />
        </div>
      </Card>
    </div>
  );
}
