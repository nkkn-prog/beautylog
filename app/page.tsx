import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-950">
      <main className="flex w-full max-w-2xl flex-col items-center gap-12 px-6 py-16">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            BeautyLog
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">サポート</p>
        </div>

        <section className="w-full rounded-2xl bg-white p-8 shadow-sm dark:bg-zinc-900">
          <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            お問い合わせ
          </h2>
          <p className="mb-6 text-zinc-600 dark:text-zinc-400">
            不具合の報告やご質問がございましたら、以下のメールアドレスまでお気軽にお問い合わせください。
          </p>
          <a
            href="mailto:info.nkkn.project@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            info.nkkn.project@gmail.com
          </a>
        </section>

        <footer className="flex flex-col items-center gap-4 text-sm text-zinc-500 dark:text-zinc-500">
          <Link
            href="/privacy"
            className="hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            プライバシーポリシー
          </Link>
          <p>&copy; {new Date().getFullYear()} BeautyLog</p>
        </footer>
      </main>
    </div>
  );
}
