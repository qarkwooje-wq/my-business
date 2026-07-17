import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4 text-center">
      <p className="font-display text-7xl font-bold text-clay-500">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-2 text-ink-soft">
        요청하신 페이지가 존재하지 않거나 이동되었습니다.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-clay-500 px-6 py-3 font-medium text-paper transition-colors hover:bg-clay-600"
      >
        홈으로 돌아가기
      </Link>
    </div>
  )
}
