import { CheckCircle } from "lucide-react";

interface SkeletonLoadingProps {
  correctCount: number;
  answersCount: number;
  type: string;
}

export const SkeletonLoading = ({ correctCount, answersCount, type }: SkeletonLoadingProps) => {
  return (
    <div className="flex-1 flex flex-col">
      {/* Header Skeleton */}
      <div className="bg-white border-b mb-4 p-3 rounded-lg shadow-md">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold flex flex-row items-center gap-1">{type.toUpperCase()} <span className="hidden sm:block">Practice</span></h1>
            <span className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={18} className="text-green-500" />
              <span className="text-sm font-medium">{correctCount}/{answersCount}</span>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="bg-white border-b mb-4 p-3 rounded-lg shadow-md">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="h-6 w-24 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
              </div>
            </div>
          </div>
        </div> */}

      {/* Main Content Skeleton */}
      <div className="flex-1 flex flex-col bg-white rounded-lg shadow-lg border border-gray-200 min-h-0 max-h-[calc(100dvh-14rem)] overflow-auto">
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* Left Panel */}
          <div className="flex-1 p-8 lg:border-r border-gray-200 overflow-y-auto">
            {/* Prompt Skeleton */}
            <div className="mb-6 p-6 bg-gray-50 rounded-xl border border-gray-200">
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
              </div>
            </div>

            {/* Question Content Skeleton */}
            <div className="space-y-4">
              <div className="h-5 bg-gray-200 rounded w-full animate-pulse" />
              <div className="h-5 bg-gray-200 rounded w-5/6 animate-pulse" />
              <div className="h-5 bg-gray-200 rounded w-4/5 animate-pulse" />
            </div>
          </div>

          {/* Right Panel */}
          <div className="p-8 bg-gray-50 overflow-y-auto border-t lg:border-t-0 border-gray-200">
            <div className="space-y-4 w-full lg:w-[400px] xl:w-[480px]">
              {/* Options Skeleton */}
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-full h-24 bg-white rounded-xl border border-gray-200 p-6 animate-pulse"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-4 bg-gray-200 rounded w-full" />
                  </div>
                </div>
              ))}

              {/* Buttons Skeleton */}
              <div className="mt-8 flex gap-4">
                <div className="flex-1 h-14 bg-gray-200 rounded-xl animate-pulse" />
                <div className="w-32 h-14 bg-gray-200 rounded-xl animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Skeleton */}
      <div className="mt-4 bg-white p-3 rounded-lg shadow-md border border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="w-64 h-2 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="h-4 w-40 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
};