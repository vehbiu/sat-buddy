"use client";

import { useState, useEffect, use, useCallback } from "react";
import { ChevronRight, X, Calculator, Eye, Timer, CheckCircle, XCircle } from "lucide-react";
import { Answer, Question } from "@/types";
import { Stats } from "@/components/stats-display";
import { ProgressBar } from "@/components/progress-bar";
import { SkeletonLoading } from "./skeleton-loading";

export default function StudyPage(props: { params: Promise<{ type: string }> }) {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [questions, setQuestions] = useState<Record<string, Question>>({});
  const [startTime, setStartTime] = useState(Date.now());
  const [loading, setLoading] = useState(true);
  const [showStats, setShowStats] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calculatorPosition, setCalculatorPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const params = use(props.params);
  const isMathMode = params.type === "math";
  const correctCount = answers.filter(a => a.correct).length;

  const fetchNextQuestion = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/study/random?type=" + params.type);
      if (!res.ok) throw new Error("Failed to fetch question");
      const question = await res.json();
      setCurrentQuestion(question);
      setQuestions(prev => ({ ...prev, [question.id]: question }));
      setSelectedOption(null);
      setTextAnswer("");
      setShowExplanation(false);
      setStartTime(Date.now());
    } catch (error) {
      console.error("Failed to fetch question:", error);
    }
    setLoading(false);
  }, [params.type]);


  useEffect(() => {
    fetchNextQuestion();
  }, [params.type]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setCalculatorPosition({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  const handleDragStart = (e: React.MouseEvent) => {
    setIsDragging(true);
    const calculatorElement = e.currentTarget as HTMLDivElement;
    const rect = calculatorElement.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleOptionSelect = useCallback((optionId: string) => {
    if (showExplanation || !currentQuestion) return;
    setSelectedOption(optionId);
  }, [showExplanation, currentQuestion]);

  const handleNext = () => {
    if (!showExplanation && currentQuestion) {
      if (currentQuestion.type === "spr" && currentQuestion.answers) {
        const isCorrect = (currentQuestion.answers as string[]).includes(textAnswer.trim());
        setShowExplanation(true);
        setAnswers([...answers, {
          questionId: currentQuestion.id,
          selected: textAnswer,
          correct: isCorrect,
          timeSpent: Date.now() - startTime
        }]);
      } else if (selectedOption) {
        setShowExplanation(true);
        const isCorrect = currentQuestion.options?.find(o => o.id === selectedOption)?.correct;
        setAnswers([...answers, {
          questionId: currentQuestion.id,
          selected: selectedOption,
          correct: isCorrect || false,
          timeSpent: Date.now() - startTime
        }]);
      }
    } else {
      fetchNextQuestion();
    }
  };

  if (showStats) {
    return <Stats answers={answers} questions={questions} onCancelAction={() => {
      setShowStats(false);
    }} />;
  }

  if (loading || !currentQuestion) {
    return (
      <SkeletonLoading correctCount={correctCount} answersCount={answers.length} type={params.type} />
    );
  }

  const renderedContent = currentQuestion.content?.replace(/\[(\w+)\]/g, (_, val) => {
    return `<span class="font-medium text-blue-600">${val}</span>`;
  });

  const hasOptions = currentQuestion.options && currentQuestion.options.length > 0;
  const isSPRWithAnswers = currentQuestion.type === "spr" && currentQuestion.answers;

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b mb-4 p-3 rounded-lg shadow-md">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold flex flex-row items-center gap-1">{params.type.toUpperCase()} <span className="hidden sm:block">Practice</span></h1>
            <span className="text-sm text-gray-500">{currentQuestion.type.toUpperCase()}</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="items-center gap-2 hidden md:flex">
              <Timer size={18} className="text-gray-500" />
              <span className="text-sm font-medium">{new Date(startTime).toLocaleTimeString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={18} className="text-green-500" />
              <span className="text-sm font-medium">{correctCount}/{answers.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-white rounded-lg shadow-lg border border-gray-200 min-h-0 max-h-[calc(100dvh-14rem)] overflow-auto">
        <div className="flex-1 flex flex-col lg:flex-row lg:min-h-0">
          <div className="flex-1 p-8 lg:border-r border-gray-200 overflow-y-auto">
            {currentQuestion.prompt && (
              <div className="mb-6 p-6 bg-gray-50 rounded-xl border border-gray-200 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: currentQuestion.prompt }}
              />
            )}

            {currentQuestion.stimulus && (
              <div className="mb-6 p-6 bg-gray-50 rounded-xl border border-gray-200 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: currentQuestion.stimulus }}
              />
            )}

            <div className="mb-6 prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: renderedContent as string }}
            />

            {showExplanation && (
              <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
                <h3 className="text-lg font-semibold mb-4 text-blue-900">Explanation</h3>
                <div className="prose prose-sm max-w-none text-blue-900 stem_paragraph"
                  dangerouslySetInnerHTML={{ __html: currentQuestion.rationale }}
                />
              </div>
            )}
          </div>

          <div className="p-8 bg-gray-50 overflow-y-auto border-t lg:border-t-0 border-gray-200 flex flex-col">
            {isMathMode && (
              <div
                className={`fixed ${showCalculator ? "block" : "hidden"} shadow-2xl rounded-xl overflow-hidden select-none`}
                style={{
                  width: "450px",
                  height: "600px",
                  left: `${calculatorPosition.x}px`,
                  top: `${calculatorPosition.y}px`,
                  background: "white",
                  resize: "both",
                  zIndex: 50
                }}
              >
                <div
                  className="bg-blue-50 p-3 flex justify-between items-center border-b border-blue-200 cursor-move"
                  onMouseDown={handleDragStart}
                >
                  <div className="flex items-center gap-2">
                    <Calculator size={18} className="text-blue-600" />
                    <span className="font-medium">Scientific Calculator</span>
                  </div>
                  <button
                    onClick={() => setShowCalculator(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X size={18} />
                  </button>
                </div>
                <iframe
                  src="https://www.desmos.com/testing/cb-sat-ap/graphing"
                  className="w-full h-full border-0"
                />
              </div>
            )}


            {isMathMode && (
              <button
                onClick={() => {
                  setShowCalculator(!showCalculator);
                  if (!showCalculator) {
                    setCalculatorPosition({ x: window.innerWidth - 500, y: 100 });
                  }
                }}
                className="mb-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl border border-blue-200 hover:bg-blue-50 transition shadow-md"
              >
                <Calculator size={20} />
                {showCalculator ? "Hide Calculator" : "Show Calculator"}
              </button>
            )}

            <div className="space-y-4 w-full lg:w-[400px] xl:w-[480px] flex-1 flex flex-col">
              {hasOptions ? (
                currentQuestion.options?.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleOptionSelect(option.id)}
                    className={`w-full text-left p-6 rounded-xl border transition shadow-md
                      ${selectedOption === option.id ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"}
                      ${showExplanation && option.correct ? "bg-green-50 border-green-500" : ""}
                      ${showExplanation && selectedOption === option.id && !option.correct ? "bg-red-50 border-red-500" : ""}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      {showExplanation && option.correct && (
                        <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
                      )}
                      {showExplanation && selectedOption === option.id && !option.correct && (
                        <XCircle className="text-red-600 flex-shrink-0" size={24} />
                      )}
                      <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: option.content }} />
                    </div>
                  </button>
                ))
              ) : isSPRWithAnswers ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={textAnswer}
                    onChange={(e) => setTextAnswer(e.target.value)}
                    placeholder="Enter your answer..."
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                    disabled={showExplanation}
                  />
                  {showExplanation && (
                    <div className={`p-4 rounded-xl border ${currentQuestion.answers!.includes(textAnswer.trim()) ? "bg-green-50 border-green-500" : "bg-red-50 border-red-500"}`}>
                      <div className="font-medium mb-2">
                        {currentQuestion.answers!.includes(textAnswer.trim()) ? "Correct!" : "Incorrect"}
                      </div>
                      <div>Accepted answers: {currentQuestion.answers!.join(", ")}</div>
                    </div>
                  )}
                </div>
              ) : (
                !showExplanation && (
                  <button
                    onClick={() => setShowExplanation(true)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg"
                  >
                    <Eye size={24} />
                    Show Answer
                  </button>
                )
              )}
            </div>

            <div className="flex flex-1 flex-col justify-end">
              <div className="mt-8 flex gap-4 max-h-24">
                {(hasOptions || isSPRWithAnswers) && (
                  <button
                    onClick={handleNext}
                    disabled={!showExplanation && (!selectedOption && !textAnswer)}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl transition shadow-lg
                    ${!showExplanation && (!selectedOption && !textAnswer)
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-blue-600 text-white hover:bg-blue-700"}`}
                  >
                    {showExplanation ? "Next Question" : "Check Answer"}
                    <ChevronRight size={24} />
                  </button>
                )}

                {!hasOptions && !isSPRWithAnswers && showExplanation && (
                  <button
                    onClick={handleNext}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg"
                  >
                    Next Question
                    <ChevronRight size={24} />
                  </button>
                )}

                {answers.length > 0 && (
                  <button
                    onClick={() => setShowStats(true)}
                    className="px-6 py-4 text-gray-700 hover:text-gray-900 border rounded-xl hover:bg-white transition shadow-md"
                  >
                    Show Stats
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white p-3 rounded-lg shadow-md border border-gray-200">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-medium">Progress</span>
            <div className="flex-1">
              <ProgressBar correct={correctCount} total={answers.length} />
            </div>
            <span className="text-sm text-gray-600 hidden lg:block">
              {correctCount}/{answers.length} Correct ({Math.round((correctCount / Math.max(answers.length, 1)) * 100)}%)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 hidden sm:block">{currentQuestion.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
}