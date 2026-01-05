import Link from 'next/link';
import React from 'react'

function ItWorks() {
  return (
    <div className="min-h-screen flex justify-center px-4 py-10">
      {/* Main Container */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-md p-6 md:p-10">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            How It Works
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Follow these simple steps to prepare for interviews using our mock
            interview platform.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">

          {/* Step 1 */}
          <div className="border rounded-xl p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
              1
            </div>
            <h3 className="text-lg font-semibold text-gray-800">
              Choose Interview Type
            </h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              Select the role or interview category you want to practice, such
              as technical, HR, or role-based interviews.
            </p>
          </div>

          {/* Step 2 */}
          <div className="border rounded-xl p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
              2
            </div>
            <h3 className="text-lg font-semibold text-gray-800">
              Answer Questions
            </h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              Respond to interview-style questions in a structured format, just
              like a real interview experience.
            </p>
          </div>

          {/* Step 3 */}
          <div className="border rounded-xl p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
              3
            </div>
            <h3 className="text-lg font-semibold text-gray-800">
              Review & Improve
            </h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              Review your responses, identify improvement areas, and build
              confidence for real interviews.
            </p>
          </div>

        </div>

        {/* Additional Info */}
        <div className="bg-gray-50 rounded-xl p-6 md:p-8 mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Why This Approach Works
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-sm">
            <li>✔ Interview-style, real-world questions</li>
            <li>✔ Self-paced practice environment</li>
            <li>✔ Focus on clarity and communication</li>
            <li>✔ Suitable for all experience levels</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-gray-500 text-sm mb-4">
            Start practicing today and feel confident in your next interview.
          </p>
          <Link href={'/dashboard'}>
          <button className="px-8 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
            Start Mock Interview
          </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ItWorks;