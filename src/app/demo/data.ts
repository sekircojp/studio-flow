import type { Brand } from "@/lib/brand";
import type { Dashboard } from "@/lib/dashboard";
import type { AttendanceStatus, RosterRow } from "@/components/roster";

/**
 * デモ用の固定データ
 * ────────────────────────────────────────────────
 * 架空のスタジオ「ひまわりダンススタジオ」。DB には一切触らない。
 * 日付だけは「今日」を基準に作り、いつ開いても今日のレッスンが並ぶようにする。
 *
 * 画面の部品は本物と同じものを使う。ここは数字と名前を用意するだけ。
 */

export const DEMO_BRAND: Brand = {
  studioName: "ひまわりダンススタジオ",
  logoUrl: null,
  brandColor: "#2a9d8f",
  tel: "052-000-0000",
  email: "info@example.com",
  postalCode: null,
  address: "愛知県名古屋市中区栄 1-1-1",
  website: null,
  invoiceRegistrationNumber: null,
  terms: null,
  termsUpdatedAt: null,
};

/** YYYY-MM-DD に日数を足す */
function shiftDate(date: string, days: number): string {
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** JST の日付＋時刻を ISO（UTC）にする */
function jst(date: string, hhmm: string): string {
  return new Date(`${date}T${hhmm}:00+09:00`).toISOString();
}

export type DemoStudent = {
  id: string;
  name: string;
  kana: string;
  age: number;
  grade: string;
  status: "active" | "trial" | "suspended_billed" | "withdrawn";
  household: string;
  guardian: string;
  classId: string;
};

export const DEMO_CLASSES = [
  { id: "c1", name: "KIDS HIPHOP 初級", room: "Aスタジオ", instructor: "RINA", time: "16:00", end: "17:00" },
  { id: "c2", name: "JAZZ 小学生", room: "Bスタジオ", instructor: "MAKI", time: "17:15", end: "18:15" },
  { id: "c3", name: "K-POP 中高生", room: "Aスタジオ", instructor: "RINA・YUTO", time: "18:30", end: "19:45" },
  { id: "c4", name: "大人 ヨガ", room: "Bスタジオ", instructor: "SAYO", time: "20:00", end: "21:00" },
];

export const DEMO_STUDENTS: DemoStudent[] = [
  { id: "s01", name: "佐藤 ひなた", kana: "さとう ひなた", age: 8, grade: "小2", status: "active", household: "佐藤家", guardian: "佐藤 美咲", classId: "c1" },
  { id: "s02", name: "佐藤 そうた", kana: "さとう そうた", age: 10, grade: "小4", status: "active", household: "佐藤家", guardian: "佐藤 美咲", classId: "c2" },
  { id: "s03", name: "田中 りお", kana: "たなか りお", age: 7, grade: "小1", status: "active", household: "田中家", guardian: "田中 恵", classId: "c1" },
  { id: "s04", name: "鈴木 あかり", kana: "すずき あかり", age: 9, grade: "小3", status: "active", household: "鈴木家", guardian: "鈴木 由美", classId: "c1" },
  { id: "s05", name: "高橋 ゆい", kana: "たかはし ゆい", age: 11, grade: "小5", status: "active", household: "高橋家", guardian: "高橋 直子", classId: "c2" },
  { id: "s06", name: "伊藤 かなで", kana: "いとう かなで", age: 13, grade: "中1", status: "active", household: "伊藤家", guardian: "伊藤 真理", classId: "c3" },
  { id: "s07", name: "渡辺 みお", kana: "わたなべ みお", age: 15, grade: "中3", status: "active", household: "渡辺家", guardian: "渡辺 綾", classId: "c3" },
  { id: "s08", name: "山本 はると", kana: "やまもと はると", age: 8, grade: "小2", status: "active", household: "山本家", guardian: "山本 彩", classId: "c1" },
  { id: "s09", name: "中村 さくら", kana: "なかむら さくら", age: 12, grade: "小6", status: "suspended_billed", household: "中村家", guardian: "中村 香", classId: "c2" },
  { id: "s10", name: "小林 れん", kana: "こばやし れん", age: 16, grade: "高1", status: "active", household: "小林家", guardian: "小林 幸子", classId: "c3" },
  { id: "s11", name: "加藤 まな", kana: "かとう まな", age: 6, grade: "年長", status: "trial", household: "加藤家", guardian: "加藤 友香", classId: "c1" },
  { id: "s12", name: "吉田 あおい", kana: "よしだ あおい", age: 10, grade: "小4", status: "active", household: "吉田家", guardian: "吉田 奈々", classId: "c2" },
];

export type DemoInvoice = {
  id: string;
  studentId: string;
  total: number;
  tax: number;
  discount: number;
  paid: number;
  status: "paid" | "issued" | "partially_paid";
  dueDate: string;
};

export function demoInvoices(today: string): DemoInvoice[] {
  const month = today.slice(0, 7);
  const due = `${month}-27`;
  const fee = (n: number) => ({ total: n, tax: Math.round(n - n / 1.1) });
  return [
    { id: "i01", studentId: "s01", ...fee(8800), discount: 0, paid: 8800, status: "paid", dueDate: due },
    { id: "i02", studentId: "s02", ...fee(7800), discount: 1000, paid: 7800, status: "paid", dueDate: due },
    { id: "i03", studentId: "s03", ...fee(8800), discount: 0, paid: 0, status: "issued", dueDate: due },
    { id: "i04", studentId: "s04", ...fee(8800), discount: 0, paid: 8800, status: "paid", dueDate: due },
    { id: "i05", studentId: "s05", ...fee(9900), discount: 0, paid: 5000, status: "partially_paid", dueDate: due },
    { id: "i06", studentId: "s06", ...fee(11000), discount: 0, paid: 11000, status: "paid", dueDate: due },
    { id: "i07", studentId: "s07", ...fee(11000), discount: 0, paid: 0, status: "issued", dueDate: due },
    { id: "i08", studentId: "s08", ...fee(8800), discount: 0, paid: 8800, status: "paid", dueDate: due },
    { id: "i09", studentId: "s09", ...fee(3300), discount: 0, paid: 3300, status: "paid", dueDate: due },
    { id: "i10", studentId: "s10", ...fee(11000), discount: 0, paid: 11000, status: "paid", dueDate: due },
    { id: "i11", studentId: "s12", ...fee(9900), discount: 0, paid: 0, status: "issued", dueDate: due },
  ];
}

export type DemoLesson = {
  id: string;
  classId: string;
  date: string;
  start_at: string;
  end_at: string;
  status: "scheduled" | "held" | "canceled";
};

/** 今日のレッスン4回。先頭は終わった扱い、最後は休講 */
export function demoLessons(today: string): DemoLesson[] {
  return DEMO_CLASSES.map((c, i) => ({
    id: `l${i + 1}`,
    classId: c.id,
    date: today,
    start_at: jst(today, c.time),
    end_at: jst(today, c.end),
    status: i === 3 ? "canceled" : "scheduled",
  }));
}

/** その回の名簿（在籍＋振替＋体験） */
export function demoRoster(lessonId: string) {
  const lesson = demoLessons("2000-01-01").find((l) => l.id === lessonId);
  const classId = lesson?.classId ?? "c1";
  const rows: RosterRow[] = DEMO_STUDENTS.filter(
    (s) => s.classId === classId && s.status !== "withdrawn" && s.status !== "trial",
  ).map((s) => ({ id: s.id, kind: "enrolled" as const, name: s.name, kana: s.kana }));
  if (classId === "c1") {
    rows.push({ id: "s05", kind: "transfer" as const, name: "高橋 ゆい", kana: "たかはし ゆい" });
    rows.push({ id: "t01", kind: "trial" as const, name: "加藤 まな", kana: "かとう まな" });
  }
  return rows;
}

export function demoInitialMarks(lessonId: string): Record<string, AttendanceStatus> {
  if (lessonId === "l1") return { s01: "present", s03: "present", s04: "late" };
  return {};
}

export function demoNotified(lessonId: string): string[] {
  return lessonId === "l1" ? ["s08"] : lessonId === "l2" ? ["s12"] : [];
}

export function demoDashboard(today: string): Dashboard {
  const month = `${today.slice(0, 7)}-01`;
  const lessons = demoLessons(today);
  return {
    todos: [
      {
        key: "trials",
        href: "/demo/students",
        title: "体験・見学の承認待ち",
        figure: "2 件",
        detail: "承認か見送りを押すと、保護者にメールで届きます",
        tone: "accent",
      },
      {
        key: "attendance",
        href: "/demo/attendance",
        title: "出欠の入力が終わっていない回",
        figure: "1 回",
        detail: "今日終わった回です。放っておくと振替権が出ません",
        tone: "warn",
      },
      {
        key: "overdue",
        href: "/demo/billing?overdue=1",
        title: "支払期限を過ぎた未納",
        figure: "¥11,000",
        detail: "1 名・1 件。入金があれば登録してください",
        tone: "warn",
      },
      {
        key: "event",
        href: "/demo",
        title: "冬の発表会 の回答待ち",
        figure: "4 名",
        detail: "未回答 3・保留 1・参加 7。締切まで 6 日",
        tone: "neutral",
      },
    ],
    lessons: lessons.map((l, i) => {
      const c = DEMO_CLASSES[i];
      const total = [5, 4, 3, 6][i];
      return {
        id: l.id,
        start_at: l.start_at,
        end_at: l.end_at,
        status: l.status,
        className: c.name,
        roomName: c.room,
        instructorName: c.instructor,
        progress: i === 0 ? { total: 6, recorded: 3 } : { total, recorded: 0 },
        flags: i === 0 ? { absences: 1, transfersIn: 1 } : i === 1 ? { absences: 1, transfersIn: 0 } : { absences: 0, transfersIn: 0 },
        trials: i === 0 ? 1 : 0,
        expected: i === 0 ? 5 : total - (i === 1 ? 1 : 0),
        ended: i === 0,
      };
    }),
    hasAnyLesson: true,
    weekChanges: { canceled: 1, absences: 3, transfersIn: 1 },
    tuition: {
      month,
      state: "open",
      billed: 99100,
      collected: 64500,
      unpaidCount: 4,
      unpaidAmount: 34600,
      overdueCount: 0,
      overdueAmount: 0,
      carriedCount: 1,
      carriedAmount: 11000,
    },
    counts: { students: 10, classes: 4, locations: 1 },
    setup: { needsLocation: false, needsSeason: false, needsClass: false },
    failed: [],
  };
}

export { shiftDate as demoShiftDate };
