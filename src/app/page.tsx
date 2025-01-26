import { BookOpen, Calculator } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto pt-16 px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            SAT Buddy
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A simple practice tool to help you prepare for the SAT. Choose a subject and practice at your own pace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <a 
            href="/study/math" 
            className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition border hover:border-blue-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <Calculator size={24} className="text-blue-600" />
                <h2 className="text-2xl font-bold group-hover:text-blue-600 transition">Math Practice</h2>
              </div>
              <p className="text-gray-600 mb-6">
                Practice math questions covering:
              </p>
              <ul className="text-gray-600 mb-6 ml-4 list-disc space-y-1">
                <li>Algebra</li>
                <li>Problem Solving</li>
                <li>Geometry</li>
                <li>Data Analysis</li>
              </ul>
              <div className="text-blue-600 font-medium group-hover:translate-x-1 transition">
                Start Practice →
              </div>
            </div>
          </a>

          <a 
            href="/study/english" 
            className="group bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition border hover:border-purple-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={24} className="text-purple-600" />
                <h2 className="text-2xl font-bold group-hover:text-purple-600 transition">English Practice</h2>
              </div>
              <p className="text-gray-600 mb-6">
                Practice English questions covering:
              </p>
              <ul className="text-gray-600 mb-6 ml-4 list-disc space-y-1">
                <li>Reading Comprehension</li>
                <li>Writing & Language</li>
                <li>Grammar & Expression</li>
                <li>Text Analysis</li>
              </ul>
              <div className="text-purple-600 font-medium group-hover:translate-x-1 transition">
                Start Practice →
              </div>
            </div>
          </a>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-8 border mb-16">
          <h2 className="text-xl font-bold mb-6">How it works:</h2>
          <div className="space-y-2 text-gray-600">
            <p>1. Choose a subject you want to practice</p>
            <p>2. Answer questions at your own pace</p>
            <p>3. Get immediate feedback and explanations</p>
            <p>4. Track your progress over time</p>
          </div>
        </div>
      </div>
    </div>
  );
}