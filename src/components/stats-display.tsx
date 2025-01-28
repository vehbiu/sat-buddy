"use client";
import { Check, X, Timer, Brain, TrendingUp, ArrowLeft } from 'lucide-react';
import { Answer, Question } from '@/types';
import Link from 'next/link';

interface StatsProps {
  answers: Answer[];
  questions: Record<string, Question>;
  onCancelAction: () => void;
}

export function Stats({ answers, questions, onCancelAction }: StatsProps) {
  const correctCount = answers.filter(a => a.correct).length;
  const accuracy = (correctCount / answers.length) * 100;
  const avgTime = answers.reduce((acc, curr) => acc + curr.timeSpent, 0) / answers.length / 1000;
  const date = new Date().toLocaleDateString();

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 print:shadow-none print:p-4 print:max-w-none">
      <button onClick={onCancelAction} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition mb-6 print:hidden">
        <ArrowLeft size={20} />
        <span>Back to Study</span>
      </button>
      <div className="flex justify-between items-center mb-6 print:mb-2">
        <div>
          <h2 className="text-2xl font-bold print:text-xl">Session Summary</h2>
          <p className="text-gray-500 hidden print:block print:text-sm">{date}</p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-4 py-2 text-gray-600 hover:text-gray-900 border rounded-lg hover:bg-gray-50 transition print:hidden"
        >
          Print Results
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 print:grid-cols-3 print:gap-4 print:mb-4">
        <div className="bg-blue-50 p-6 rounded-lg print:bg-white print:p-0 print:border-r">
          <div className="flex items-center gap-2 text-blue-600 mb-2 print:text-black">
            <Brain size={20} className="print:hidden" />
            <p className="font-medium">Questions Attempted</p>
          </div>
          <p className="text-3xl font-bold print:text-2xl">{answers.length}</p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg print:bg-white print:p-0 print:border-r">
          <div className="flex items-center gap-2 text-green-600 mb-2 print:text-black">
            <TrendingUp size={20} className="print:hidden" />
            <p className="font-medium">Overall Accuracy</p>
          </div>
          <p className="text-3xl font-bold print:text-2xl">{accuracy.toFixed(1)}%</p>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg print:bg-white print:p-0">
          <div className="flex items-center gap-2 text-purple-600 mb-2 print:text-black">
            <Timer size={20} className="print:hidden" />
            <p className="font-medium">Average Time per Question</p>
          </div>
          <p className="text-3xl font-bold print:text-2xl">{avgTime.toFixed(1)}s</p>
        </div>
      </div>

      <div className="mt-8 print:mt-4">
        <h3 className="font-medium mb-4 text-lg print:text-base print:border-t print:pt-4">Question Review</h3>
        <div className="space-y-6 print:space-y-8">
          {answers.map((answer, i) => {
            const question = questions[answer.questionId];
            if (!question) return null;

            const selectedOption = question.options?.find(o => o.id === answer.selected);
            const correctOption = question.options?.find(o => o.correct);

            return (
              <div key={i} className="bg-gray-50 rounded-lg overflow-hidden print:bg-white print:border-b print:pb-6 last:print:border-b-0 print:break-inside-avoid-page">
                <div className="p-4 print:p-0">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      {answer.correct ? (
                        <Check className="text-green-600 print:w-4 print:h-4" />
                      ) : (
                        <X className="text-red-600 print:w-4 print:h-4" />
                      )}
                      <span className="font-medium print:text-sm">
                        Question {i + 1}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600 print:text-xs">
                      Time taken: {(answer.timeSpent / 1000).toFixed(1)}s
                    </span>
                  </div>

                  <div className="prose prose-sm max-w-none print:text-sm">
                    <div className="font-medium print:text-base print:break-inside-avoid"
                      dangerouslySetInnerHTML={{ __html: question.content as string }}
                    />

                    <div className="mt-4 space-y-2 print:mt-2 print:space-y-1 print:break-inside-avoid">
                      <p className="font-medium text-gray-600 print:text-sm">Your answer:</p>
                      <div className={`${answer.correct ? "text-green-600" : "text-red-600"} print:text-sm`}
                        dangerouslySetInnerHTML={{ __html: selectedOption?.content || "No answer selected" }}
                      />

                      {!answer.correct && correctOption && (
                        <div className="print:break-inside-avoid">
                          <p className="font-medium text-gray-600 print:text-sm">Correct answer:</p>
                          <div className="text-green-600 print:text-sm"
                            dangerouslySetInnerHTML={{ __html: correctOption.content }}
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-4 print:mt-2 print:border-l print:border-gray-200 print:pl-4 print:break-inside-avoid">
                      <p className="font-medium text-gray-600 print:text-sm">Explanation:</p>
                      <div className="text-gray-600 stem_paragraph print:text-sm"
                        dangerouslySetInnerHTML={{ __html: question.rationale }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="w-full mt-8 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition print:hidden"
      >
        Start New Session
      </button>

      <div className="hidden print:block print:text-center print:text-gray-500 print:text-xs print:mt-8">
        Practice Session Results - Generated on {date}
      </div>
    </div>
  );
}