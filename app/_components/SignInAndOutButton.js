function SignInAndOutButton({ label, action }) {
  return (
    <form action={action}>
      <button className="flex items-center gap-4 text-xl md:text-2xl text-white bg-brand-green rounded-full px-6 py-4 cursor-pointer">
        <img
          src="https://authjs.dev/img/providers/google.svg"
          alt="Google logo"
          height="24"
          width="24"
        />
        <span>{label}</span>
      </button>
    </form>
  );
}

export default SignInAndOutButton;
