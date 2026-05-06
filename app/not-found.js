import Link from "next/link";

function NotFound() {
  return (
    <main className="min-h-screen flex justify-center items-center ">
      <div className="flex flex-col gap-10 mt-10 items-center">
        {/* <h1 className="text-3xl font-semibold">
          This page could not be found :(
        </h1> */}
        <h1 className="text-3xl md:text-4xl font-semibold mb-3">
          Oops! Page not found
        </h1>
        <p className="text-xl md:text-2xl text-center mb-8 leading-relaxed">
          We couldn&apos;t find what you&apos;re looking for. The page may have
          been moved or doesn&apos;t exist anymore.
        </p>
        <Link
          href="/"
          className="text-xl sm:text-2xl bg-brand-green text-brand-light rounded-full px-10 py-6 font-medium cursor-pointer"
        >
          Go to homepage
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
