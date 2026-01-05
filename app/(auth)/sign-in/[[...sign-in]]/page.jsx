import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <section className="min-h-screen bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">

        {/* Left Column - Image */}
        <div className="hidden md:block">
          <img
            src="/images/signup.jpg"
            alt="Sign up"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Column - Sign In */}
        <div className="flex items-center justify-center px-6">
          <div className="w-full max-w-md">
            <SignIn />
          </div>
        </div>

      </div>
    </section>
  );
}
