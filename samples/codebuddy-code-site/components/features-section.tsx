import { Button } from "@/components/ui/button"

export function FeaturesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Deep coding at terminal speed</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            CodeBuddy Code integrates the full power of large models directly into your terminal, providing deep
            codebase awareness and the ability to edit files and execute commands seamlessly in your environment.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Deep Code Understanding</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Explores your entire codebase with genetic search</li>
                <li>• Identifies dependencies without manual input</li>
                <li>• Provides context-aware insights for smarter edits</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Automated, Coordinated Changes</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Applies refactors and updates across multiple files</li>
                <li>• Ensures consistency to prevent merge conflicts</li>
                <li>• Integrates with your test suites to validate change</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Seamless Integration & Control</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Preview changes without your approval</li>
                <li>• Customizable via SDK or GitHub Actions to fit your workflow</li>
                <li>• Add follow-up</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex space-x-2 mb-4">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Example 1
              </Button>
              <Button size="sm" variant="outline">
                Example 2
              </Button>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex space-x-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="flex space-x-2 text-xs text-gray-400">
                  <span>Terminal</span>
                  <span>Result</span>
                </div>
              </div>
              <div className="h-64 bg-gray-800 rounded border border-gray-700"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
