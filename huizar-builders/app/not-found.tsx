import Link from "next/link";

export default function NotFound() {
  return (
    <main className="field-blue flex min-h-[100svh] items-center text-white">
      <div className="container-site">
        <p className="kicker text-azure-light">Page not found</p>
        <h1 className="display mt-5 text-display-lg">This page is not on the drawings.</h1>
        <Link href="/" className="btn-light mt-10">Return home <span aria-hidden="true">→</span></Link>
      </div>
    </main>
  );
}
