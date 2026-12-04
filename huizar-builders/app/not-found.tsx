import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] bg-white p-2 md:p-3">
      <div className="plate flex flex-1 items-center bg-[radial-gradient(120%_120%_at_85%_0%,#1b4588_0%,#0c2147_42%,#071630_78%)]">
        <div className="container-site">
          <p className="label text-azure-light">(Page not found)</p>
          <h1 className="title mt-8 text-display-lg">This page is not <em className="italic">on the drawings.</em></h1>
          <Link href="/" className="pill-light mt-12">Return home</Link>
        </div>
      </div>
    </main>
  );
}
