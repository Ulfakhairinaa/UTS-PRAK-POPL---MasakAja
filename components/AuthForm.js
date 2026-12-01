import Link from "next/link";

export default function AuthForm({
  title, showName, action, pending, error,
  submitLabel, altText, altHref, altLabel,
}) {
  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-bold">{title}</h1>

      <form action={action} className="mt-6 grid gap-4">
        {showName && (
          <label className="flex flex-col text-sm">
            Nama
            <input name="name" required className="mt-1 rounded border p-2" />
          </label>
        )}
        <label className="flex flex-col text-sm">
          Email
          <input name="email" type="email" required className="mt-1 rounded border p-2" />
        </label>
        <label className="flex flex-col text-sm">
          Password
          <input name="password" type="password" required minLength={6} className="mt-1 rounded border p-2" />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          disabled={pending}
          className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700 disabled:opacity-60"
        >
          {pending ? "Memproses..." : submitLabel}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-600">
        {altText}{" "}
        <Link href={altHref} className="text-orange-600 hover:underline">
          {altLabel}
        </Link>
      </p>
    </main>
  );
}