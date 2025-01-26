interface ProgressBarProps {
  correct: number;
  total: number;
}

export function ProgressBar({ correct, total }: ProgressBarProps) {
  const percentage = total > 0 ? (correct / total) * 100 : 0;
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className="bg-green-600 h-2 rounded-full transition-all duration-500"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

