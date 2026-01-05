import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            AI-Powered Mock Interviews
            <span className="block text-blue-600 mt-2">
              Practice. Improve. Succeed.
            </span>
          </h1>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Prepare for real interviews with AI-driven mock interview sessions
            designed to evaluate your skills, communication, and confidence
            in a realistic interview environment.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link href={'/dashboard'}>
            <button className="px-8 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
              Start Mock Interview
            </button>
            </Link>
            <button className="px-8 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
              How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Why Choose AI Mock Interviews?
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Our platform combines artificial intelligence with structured
              interview workflows to help you perform at your best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                AI
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                AI-Driven Questions
              </h3>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                Interview questions are intelligently generated to match real
                industry standards and role requirements.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                📊
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Structured Feedback
              </h3>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                Receive clear insights on communication, clarity, and areas of
                improvement after each interview.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                🎯
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Real Interview Experience
              </h3>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                Practice in a realistic interview format that builds confidence
                and reduces interview anxiety.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              How AI Mock Interview Works
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              A simple, guided process designed to help you prepare effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            <div className="border rounded-xl p-6">
              <div className="text-blue-600 font-bold text-lg mb-3">01</div>
              <h3 className="text-lg font-semibold text-gray-800">
                Select Interview Type
              </h3>
              <p className="mt-3 text-gray-600 text-sm">
                Choose technical, HR, or role-specific interview sessions.
              </p>
            </div>

            <div className="border rounded-xl p-6">
              <div className="text-blue-600 font-bold text-lg mb-3">02</div>
              <h3 className="text-lg font-semibold text-gray-800">
                Answer AI Questions
              </h3>
              <p className="mt-3 text-gray-600 text-sm">
                Respond to structured questions in a real interview format.
              </p>
            </div>

            <div className="border rounded-xl p-6">
              <div className="text-blue-600 font-bold text-lg mb-3">03</div>
              <h3 className="text-lg font-semibold text-gray-800">
                Review Performance
              </h3>
              <p className="mt-3 text-gray-600 text-sm">
                Analyze feedback and improve with each practice session.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Ready to Ace Your Next Interview?
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Start practicing with AI-powered mock interviews and boost your
            confidence today.
          </p>
          <button className="mt-8 px-10 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
            Get Started Now
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;