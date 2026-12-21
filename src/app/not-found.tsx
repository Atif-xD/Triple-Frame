import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-end bg-ink text-white">
      <div className="wrap pb-16 pt-40">
        <p className="eyebrow text-white/60">404</p>
        <h1 className="display mt-5 text-[clamp(3rem,10vw,8rem)]">Out of frame</h1>
        <p className="mt-6 max-w-md text-white/70">That page doesn’t exist. Head back and pick a service.</p>
        <Link href="/" className="btn btn-light mt-9 max-sm:w-full">
          Back to home
        </Link>
      </div>
    </section>
  );
}
