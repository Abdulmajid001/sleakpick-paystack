"use client";

export default function Error({ error, reset }) {
  return (
    <main className="min-h-screen flex justify-center items-center">
      <div className="flex flex-col gap-10 mt-10 items-center p-4">
        <h1 className="text-3xl font-semibold">Something went wrong!</h1>
        <p className="text-xl">{error.message}</p>

        <button
          onClick={reset}
          className="text-xl sm:text-2xl bg-brand-green text-brand-light rounded-full px-10 py-6 font-medium cursor-pointer"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
