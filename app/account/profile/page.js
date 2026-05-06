import { auth } from "@/app/_lib/auth";

export default async function ProfilePage() {
  const session = await auth();

  return (
    <div className="max-w-6xl mx-auto text-brand-dark border border-brand-green rounded-3xl p-10 mt-10">
      {/* Header */}
      <div className="pb-6 mb-8">
        <h2 className="text-3xl font-bold mb-2">My Profile</h2>
      </div>

      {/* Form */}
      <form className="space-y-8">
        {/* Name */}
        <div>
          <label className="block text-gray-600 text-xl mb-2">Full Name</label>
          <input
            type="text"
            value={session?.user?.name}
            disabled
            className="w-full border border-brand-green rounded-full p-4 text-xl text-gray-600 focus:outline-none cursor-not-allowed"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-600 text-xl mb-2">Email</label>
          <input
            type="email"
            value={session?.user?.email}
            disabled
            className="w-full border border-brand-green rounded-full p-4 text-xl text-gray-600 focus:outline-none cursor-not-allowed"
          />
        </div>

        {/* Update Button */}
        {/* <div className="pt-4">
          <input
            type="button"
            disabled
            className="bg-brand-green text-white text-xl font-semibold px-8 py-3 rounded-full hover:bg-gray-900 transition w-full sm:w-auto"
            value="Update Info"
          />
        </div> */}
      </form>
    </div>
  );
}
