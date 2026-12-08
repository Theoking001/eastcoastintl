import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-start justify-center gap-6 px-[120px]">
      <p className="caps text-red">Not found</p>
      <h1 className="text-6xl tracking-[-0.025em]">This part of the journey doesn’t exist yet.</h1>
      <Link href="/" className="rounded-full bg-ink px-6 py-3 text-[17px] text-paper">
        Back to the cover
      </Link>
    </main>
  );
}
