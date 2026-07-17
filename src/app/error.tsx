'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4 text-center">
      <p className="text-5xl font-bold text-clay-300">!</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
        문제가 발생했습니다
      </h1>
      <p className="mt-2 text-ink-soft">
        {error.message || '알 수 없는 오류가 발생했습니다.'}
      </p>
      <button
        onClick={reset}
        className="mt-8 rounded-lg bg-clay-500 px-6 py-3 font-medium text-paper transition-colors hover:bg-clay-600"
      >
        다시 시도
      </button>
    </div>
  )
}
