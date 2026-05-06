import Link from "next/link";

function Button({ text, href, className }) {
  return (
    <Link
      href={href}
      className={`ml-auto px-8 py-6 rounded-full sm:px-8 sm:py-5 text-3xl md:text-4xl text-brand-light bg-brand-dark hover:bg-brand-blue shadow hover:shadow-md transition shadow cursor-pointer ${className}`}
    >
      {text}
    </Link>
  );
}

export default Button;
