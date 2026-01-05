import React from 'react'

function UpgradePage() {
  return (
    <div className="min-h-screen flex justify-center px-4 py-10">
      {/* Main Container */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-md p-6 md:p-10">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Upgrade Your Interview Experience
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Unlock advanced mock interview features designed to help you prepare
            with confidence, improve your performance, and stand out in real
            interviews.
          </p>
        </div>

        {/* Plans Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">

          {/* Basic Plan */}
          <div className="border rounded-xl p-6 text-center">
            <h3 className="text-xl font-semibold text-gray-800">Basic</h3>
            <p className="mt-2 text-gray-500">Free</p>

            <ul className="mt-6 space-y-3 text-gray-600 text-sm">
              <li>Access to limited mock questions</li>
              <li>Standard interview layout</li>
              <li>Self-paced practice</li>
            </ul>

            <button className="mt-8 w-full px-5 py-2 rounded-lg border text-gray-700 hover:bg-gray-50">
              Current Plan
            </button>
          </div>

          {/* Pro Plan */}
          <div className="border-2 border-blue-600 rounded-xl p-6 text-center">
            <h3 className="text-xl font-semibold text-gray-900">Pro</h3>
            <p className="mt-2 text-blue-600 font-medium">Most Popular</p>

            <ul className="mt-6 space-y-3 text-gray-700 text-sm">
              <li>Unlimited mock interview questions</li>
              <li>Role-based interview sessions</li>
              <li>Answer review & feedback</li>
              <li>Progress tracking</li>
            </ul>

            <button className="mt-8 w-full px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
              Upgrade to Pro
            </button>
          </div>

          {/* Premium Plan */}
          <div className="border rounded-xl p-6 text-center">
            <h3 className="text-xl font-semibold text-gray-800">Premium</h3>
            <p className="mt-2 text-gray-500">Best for Professionals</p>

            <ul className="mt-6 space-y-3 text-gray-600 text-sm">
              <li>Live interview simulations</li>
              <li>Expert-curated questions</li>
              <li>Detailed performance insights</li>
              <li>Priority support</li>
            </ul>

            <button className="mt-8 w-full px-5 py-2 rounded-lg border text-gray-700 hover:bg-gray-50">
              Upgrade to Premium
            </button>
          </div>

        </div>

        {/* Benefits Section */}
        <div className="bg-gray-50 rounded-xl p-6 md:p-8 mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Why Upgrade?
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-sm">
            <li>✔ Practice with real interview-style questions</li>
            <li>✔ Improve communication and confidence</li>
            <li>✔ Track your interview readiness</li>
            <li>✔ Prepare faster with structured sessions</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-gray-500 text-sm mb-4">
            Choose a plan that fits your interview preparation goals.
          </p>
          <button className="px-8 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
            Get Started Today
          </button>
        </div>

      </div>
    </div>
  );
};

export default UpgradePage;
