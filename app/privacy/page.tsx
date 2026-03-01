import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー | BeautyLog",
  description: "BeautyLogアプリのプライバシーポリシー",
};

export default function Privacy() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-950">
      <main className="flex w-full max-w-2xl flex-col gap-8 px-6 py-16">
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            &larr; サポートページに戻る
          </Link>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            プライバシーポリシー
          </h1>
        </div>

        <article className="prose prose-zinc dark:prose-invert max-w-none">
          <section className="bg-white p-8 shadow-sm dark:bg-zinc-900">
            <h2 className="mt-0 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              はじめに
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              本プライバシーポリシーは、BeautyLog（以下「本アプリ」）における個人情報の取り扱いについて説明します。本アプリをご利用いただく際には、本ポリシーに同意いただいたものとみなします。
            </p>
          </section>

          <section className="bg-white p-8 shadow-sm dark:bg-zinc-900">
            <h2 className="mt-0 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              収集する情報
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              本アプリでは、以下の情報を収集します。
            </p>
            <ul className="text-zinc-600 dark:text-zinc-400">
              <li>
                <strong>メールアドレス</strong>：アカウントの作成・認証に使用します
              </li>
              <li>
                <strong>美容記録データ</strong>
                ：ユーザーが入力した美容に関する記録データ
              </li>
            </ul>
          </section>

          <section className="bg-white p-8 shadow-sm dark:bg-zinc-900">
            <h2 className="mt-0 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              情報の使用目的
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              収集した情報は、以下の目的で使用します。
            </p>
            <ul className="text-zinc-600 dark:text-zinc-400">
              <li>本アプリのサービス提供・運営</li>
              <li>ユーザーアカウントの管理</li>
              <li>ユーザーからのお問い合わせへの対応</li>
              <li>サービスの改善・新機能の開発</li>
            </ul>
          </section>

          <section className="bg-white p-8 shadow-sm dark:bg-zinc-900">
            <h2 className="mt-0 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              データの管理・保護
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              ユーザーのデータはサーバーに保存され、適切なセキュリティ対策を講じて管理しています。不正アクセス、紛失、破壊、改ざん、漏洩などを防止するため、技術的・組織的な安全管理措置を実施しています。
            </p>
          </section>

          <section className="bg-white p-8 shadow-sm dark:bg-zinc-900">
            <h2 className="mt-0 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              第三者への提供
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              本アプリでは、ユーザーの個人情報を第三者に提供することはありません。ただし、法令に基づく場合や、ユーザーの同意がある場合はこの限りではありません。
            </p>
          </section>

          <section className="bg-white p-8 shadow-sm dark:bg-zinc-900">
            <h2 className="mt-0 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              ユーザーの権利
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              ユーザーは、ご自身の個人情報について以下の権利を有します。
            </p>
            <ul className="text-zinc-600 dark:text-zinc-400">
              <li>個人情報の開示を求める権利</li>
              <li>個人情報の訂正・削除を求める権利</li>
              <li>アカウントの削除を求める権利</li>
            </ul>
            <p className="text-zinc-600 dark:text-zinc-400">
              これらのご要望は、下記のお問い合わせ先までご連絡ください。
            </p>
          </section>

          <section className="bg-white p-8 shadow-sm dark:bg-zinc-900">
            <h2 className="mt-0 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              プライバシーポリシーの変更
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              本ポリシーの内容は、法令の変更やサービス内容の変更に伴い、予告なく変更することがあります。変更後のポリシーは、本ページに掲載した時点で効力を生じます。
            </p>
          </section>

          <section className="bg-white p-8 shadow-sm dark:bg-zinc-900">
            <h2 className="mt-0 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              お問い合わせ
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              本ポリシーに関するお問い合わせは、以下のメールアドレスまでご連絡ください。
            </p>
            <p>
              <a
                href="mailto:info.nkkn.project@gmail.com"
                className="text-zinc-900 underline hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
              >
                info.nkkn.project@gmail.com
              </a>
            </p>
          </section>
        </article>

        <footer className="text-center text-sm text-zinc-500 dark:text-zinc-500">
          &copy; {new Date().getFullYear()} BeautyLog
        </footer>
      </main>
    </div>
  );
}
