import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="wrap py-32">
    <h1 className="mb-8 text-3xl">페이지를 찾을 수 없습니다.</h1>
    <Link href="/" className="pill">홈으로 이동</Link>
  </main>;
}
