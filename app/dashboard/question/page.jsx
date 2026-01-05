import React from 'react'

function QuestionsPage() {
  return (
    <div className="min-h-screen flex justify-center px-4 py-10">
      {/* Main Container */}
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-md p-6 md:p-10">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            About Mock Interview Questions
          </h1>
          <p className="mt-4 text-gray-600 leading-relaxed max-w-2xl mx-auto">
            This section explains how mock interview questions are structured and
            how they help candidates prepare for real interview scenarios.
          </p>
        </div>

        {/* Section 1 */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Purpose of These Questions
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The mock interview questions are designed to reflect common topics
            asked in real interviews. They focus on evaluating communication,
            technical understanding, problem-solving ability, and overall
            confidence.
          </p>
        </div>

        {/* Section 2 */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            How Questions Are Organized
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Questions are presented in a clear, numbered format so candidates can
            easily follow the interview flow. Each question stands alone and
            encourages detailed and structured responses.
          </p>
        </div>

        {/* Section 3 */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            What You Should Focus On
          </h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Clarity and structure in your answers</li>
            <li>Real examples from your experience</li>
            <li>Your problem-solving approach</li>
            <li>Confidence and communication skills</li>
          </ul>
        </div>

        {/* Section 4 */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Who Can Use This
          </h2>
          <p className="text-gray-600 leading-relaxed">
            These mock interview questions are suitable for freshers, experienced
            professionals, and anyone preparing for technical or HR interviews
            across different roles.
          </p>
        </div>

        {/* Footer */}
        <div className="text-center border-t pt-6">
          <p className="text-sm text-gray-500 mb-4">
            Practice regularly to build confidence and improve interview
            performance.
          </p>
          <button className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
            Start Practicing
          </button>
        </div>

      </div>
    </div>
  );
};

export default QuestionsPage;