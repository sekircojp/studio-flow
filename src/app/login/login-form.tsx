"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Mail, TriangleAlert } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Card, fieldClass, labelClass, primaryButtonClass } from "@/components/ui";
import { APP_NAME } from "@/config/app";
import { devLogin as devLoginAction } from "./dev-actions";

/**
 * ログインフォーム（メール確認コード方式・パスワード不要）
 * ────────────────────────────────────────────────
 * 設計書 2章。保護者層が主要な利用者になるため、
 * 「パスワードを忘れた」という問い合わせが構造的に発生しない方式にする。
 *
 * 流れ:
 *   1. メールアドレスを入力 → send-verification-code が6桁を送る
 *   2. 届いた6桁を入力 → verify-code が照合し、トークンを返す
 *   3. そのトークンで verifyOtp してセッションを Cookie に確立する
 *
 * 照合はすべてサーバー側。コードの正解はブラウザに一度も渡らない。
 */

/** verify-code が返す理由コードを、利用者向けの日本語にする */
const REASON_MESSAGES: Record<string, string> = {
  invalid_input: "コードは6桁の数字です。",
  no_code: "コードの有効期限が切れています。もう一度送信してください。",
  expired: "コードの有効期限が切れています。もう一度送信してください。",
  too_many_attempts:
    "入力を間違えた回数が上限に達しました。もう一度送信してください。",
  mismatch: "コードが違います。",
  server_error: "うまくいきませんでした。時間をおいて試してください。",
};

type Step = "email" | "code";

export default function LoginForm({
  devLogin: devLoginAvailable = false,
}: {
  /** 開発用ログインを出すか。手元で DEV_LOGIN=1 のときだけ true */
  devLogin?: boolean;
}) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSendCode(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const supabase = createClient();
      const { error } = await supabase.functions.invoke("send-verification-code", {
        body: { email: email.trim().toLowerCase() },
      });

      if (error) {
        setMessage("確認コードを送信できませんでした。時間をおいて試してください。");
        return;
      }

      // 登録済みかどうかはここでは分からない（意図的にそうしている）。
      // 未登録のアドレスにも同じ案内を出す。
      setStep("code");
    } finally {
      setBusy(false);
    }
  }

  /**
   * 開発用ログイン（手元のみ）
   *
   * 確認コードの送信と照合だけを飛ばす。セッションの張り方は通常と同じで、
   * サーバーが返したトークンで verifyOtp する。
   */
  async function handleDevLogin(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const result = await devLoginAction(email.trim().toLowerCase());
      if (result.error || !result.token_hash) {
        setMessage(result.error ?? "ログインできませんでした。");
        return;
      }

      const supabase = createClient();
      const { error } = await supabase.auth.verifyOtp({
        token_hash: result.token_hash,
        type: "magiclink",
      });
      if (error) {
        setMessage("ログインできませんでした。もう一度お試しください。");
        return;
      }

      router.replace("/");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const supabase = createClient();
      const { data, error } = await supabase.functions.invoke("verify-code", {
        body: { email: email.trim().toLowerCase(), code: code.trim() },
      });

      if (error || !data) {
        setMessage(REASON_MESSAGES.server_error);
        return;
      }

      if (!data.valid) {
        const base = REASON_MESSAGES[data.reason] ?? REASON_MESSAGES.server_error;
        const left =
          typeof data.attempts_left === "number" && data.attempts_left > 0
            ? `（あと${data.attempts_left}回）`
            : "";
        setMessage(base + left);
        return;
      }

      if (!data.registered) {
        // コードは届いている＝本人のメールボックス。状況をはっきり伝えてよい
        setMessage(
          "このメールアドレスは登録されていません。スタジオにお問い合わせください。",
        );
        return;
      }

      // セッションを Cookie に確立する。ここからサーバー側でもロールを判定できる
      const { error: otpError } = await supabase.auth.verifyOtp({
        token_hash: data.token_hash,
        type: "magiclink",
      });

      if (otpError) {
        setMessage("ログインできませんでした。もう一度お試しください。");
        return;
      }

      router.replace("/");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden bg-sf-bg p-6">
      {/*
       * 背景の光。濃紺とアクセントの2色を、ぼかして遠くに置く。
       * 中身の白いカードが「面の上に浮いている」ように見せるためのもので、
       * 文字の後ろには掛からない位置にしてある
       */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute -left-32 -top-32 size-[480px] rounded-full bg-sf-nav/[0.07] blur-3xl" />
        <div className="absolute -bottom-40 -right-24 size-[520px] rounded-full bg-sf-accent/[0.09] blur-3xl" />
      </div>

      <div className="sf-enter w-full max-w-sm">
        <p className="sf-kicker mb-3 text-center">{APP_NAME}</p>
        <Card className="p-6 shadow-float sm:p-8">
        <h1 className="text-[22px] font-bold tracking-tight text-sf-ink">
          {step === "email" ? "ログイン" : "確認コードの入力"}
        </h1>
        <p className="mt-1.5 text-[13px] leading-relaxed text-sf-body">
          {step === "email"
            ? "メールアドレスに確認コードをお送りします。"
            : `${email} に6桁のコードを送りました。`}
        </p>

        {step === "email" ? (
          <form onSubmit={handleSendCode} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className={labelClass}>
                メールアドレス
              </label>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={fieldClass}
              />
            </div>

            <button
              type="submit"
              disabled={busy || !email.trim()}
              className={`${primaryButtonClass} w-full py-2.5`}
            >
              {busy ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : (
                <Mail className="size-4" aria-hidden />
              )}
              確認コードを送る
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="mt-6 space-y-4">
            <div>
              <label htmlFor="code" className={labelClass}>
                確認コード（6桁）
              </label>
              <input
                id="code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className={`${fieldClass} text-center text-2xl tracking-[0.4em]`}
              />
            </div>

            <button
              type="submit"
              disabled={busy || code.length !== 6}
              className={`${primaryButtonClass} w-full py-2.5`}
            >
              {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
              ログイン
            </button>

            <button
              type="button"
              onClick={() => {
                setStep("email");
                setCode("");
                setMessage("");
              }}
              className="w-full text-[13px] text-sf-muted underline"
            >
              メールアドレスを入れ直す
            </button>
          </form>
        )}

        {message && (
          <p
            role="status"
            className="mt-4 rounded-lg bg-sf-warn/10 px-3 py-2 text-[13px] text-sf-ink"
          >
            {message}
          </p>
        )}

        {/* 手元で DEV_LOGIN=1 のときだけ出る。本番では描画されない */}
        {devLoginAvailable && step === "email" && (
          <div className="mt-6 rounded-lg border border-dashed border-sf-warn/60 bg-sf-warn/8 p-3">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-sf-warn">
              <TriangleAlert className="size-3.5" aria-hidden />
              開発モード
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-sf-body">
              確認コードを飛ばしてログインします。メールが届かないアドレス
              （講師・保護者のテスト用）の画面を見るためのものです。
            </p>
            <button
              type="button"
              onClick={handleDevLogin}
              disabled={busy || !email.trim()}
              className="mt-2 w-full rounded-lg border border-sf-warn/60 px-3 py-2 text-[12px] font-medium text-sf-warn transition hover:bg-sf-warn/10 disabled:opacity-50"
            >
              コード無しでログイン
            </button>
          </div>
        )}
        </Card>
        <p className="mt-5 text-center text-[12px] text-sf-muted">
          メールに届いた6桁のコードで本人確認します。パスワードは不要です。
        </p>
        <p className="mt-3 text-center text-[12px]">
          <Link href="/demo" className="text-sf-accent underline underline-offset-2">
            ログインせずにデモ画面を見る
          </Link>
        </p>
      </div>
    </main>
  );
}
