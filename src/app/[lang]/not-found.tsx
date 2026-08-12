import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-ink-500">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-ink-950">
          Page not found
        </h1>
        <p className="mt-2 text-ink-500">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/en"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-ink-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}