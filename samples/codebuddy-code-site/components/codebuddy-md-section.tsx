import { Button } from "@/components/ui/button"

export function CodeBuddyMdSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">CodeBuddy.md</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              An open-standard markdown file that functions as a comprehensive playbook for AI development assistants.
            </p>
            <p className="text-gray-600 leading-relaxed">
              This centralized configuration eliminates the need for multiple tool-specific instruction files by
              providing a single source of truth for project setup, coding standards, testing procedures, and deployment
              guidelines that work across diverse AI coding platforms.
            </p>
            <div className="flex space-x-4">
              <Button className="bg-blue-600 hover:bg-blue-700">Explore Examples</Button>
              <Button variant="outline">How to use</Button>
            </div>
          </div>

          <div className="lg:pl-0">
            <div className="bg-white rounded-lg border shadow-sm p-6 px-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-900">CODEBUDDY.md</span>
                <div className="w-4 h-4 border border-gray-300 rounded"></div>
              </div>
              <div className="space-y-3 text-sm font-mono">
                <div className="text-blue-600"># Setup commands</div>
                <div className="text-gray-600">
                  - Install deps: <span className="text-green-600">npm install</span>
                </div>
                <div className="text-gray-600">
                  - Start dev server: <span className="text-green-600">npm dev</span>
                </div>
                <div className="text-gray-600">
                  - Run tests: <span className="text-green-600">npm test</span>
                </div>
                <div className="mt-4 text-blue-600"># Code style</div>
                <div className="text-gray-600">- TypeScript strict mode</div>
                <div className="text-gray-600">- Simple queries, no templates</div>
                <div className="text-gray-600">- Use functional patterns where possible</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
