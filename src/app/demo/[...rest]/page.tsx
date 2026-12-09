import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, EmptyState, secondaryButtonClass } from "@/components/ui";

/** デモで用意していない画面に来たときの受け皿 */
export default function DemoFallback() {
  return (
    <Card className="p-5">
      <EmptyState
        title="この画面はデモでは用意していません"
        description="ダッシュボード・生徒・出欠管理・月謝・保護者の画面をご覧いただけます。すべての画面はログイン後の本番環境で使えます。"
        action={
          <Link href="/demo" className={secondaryButtonClass}>
            <ArrowLeft className="size-3.5" aria-hidden />
            ダッシュボードへ戻る
          </Link>
        }
      />
    </Card>
  );
}
