export function CapabilitiesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">What Can You Do with CodeBuddy Code?</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Faster Project Onboarding</h3>
              <p className="text-gray-600 leading-relaxed">
                CodeBuddy Code quickly analyzes and explains your entire project. It automatically maps dependencies and
                structure in seconds, so you don't need to manually sift through files to understand the codebase.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Seamless Issue-to-PR Flow</h3>
              <p className="text-gray-600 leading-relaxed">
                No more tool juggling. CodeBuddy Code connects directly with GitHub, GitLab, and your CLI to take care
                of the entire workflow—reading tickets, writing code, running tests, and opening pull requests—while you
                stay focused.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Smarter, Multi-File Edits</h3>
              <p className="text-gray-600 leading-relaxed">
                With its deep understanding of your project's design and dependencies, CodeBuddy Code can perform
                complex refactors and edits across multiple files—resulting in changes that actually work, not just
                placeholders.
              </p>
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="bg-gray-900 rounded-lg shadow-2xl">
              <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <div className="flex space-x-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
              <div className="h-80 bg-gray-800 p-4">
                <div className="h-full bg-gray-900 rounded border border-gray-600"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
