import { useRef, useEffect } from 'react';
import StageCard from './StageCard';

export default function StageBoard({
  stages,
  currentStageIndex,
  onStageClick,
}) {
  const currentRef = useRef(null);

  useEffect(() => {
    if (currentRef.current) {
      currentRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [currentStageIndex]);

  const getStatus = (index) => {
    if (index < currentStageIndex) return 'completed';
    if (index === currentStageIndex) return 'current';
    return 'upcoming';
  };

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex items-stretch gap-3 px-4 pt-6 min-w-max">
        {stages.map((stage, index) => (
          <div key={stage.id} className="flex items-stretch gap-3">
            <div ref={index === currentStageIndex ? currentRef : null}>
              <StageCard
                stage={stage}
                status={getStatus(index)}
                isCurrent={index === currentStageIndex}
                onClick={() => onStageClick(index)}
              />
            </div>

            {/* Connector arrow between cards */}
            {index < stages.length - 1 && (
              <div className="flex items-center self-center">
                <svg
                  className={`w-6 h-6 shrink-0 transition-colors duration-300 ${
                    index < currentStageIndex
                      ? 'text-green-400'
                      : 'text-gray-300'
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
