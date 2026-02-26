import { useState } from 'react';
import { stages } from './data/stages';
import StageBoard from './components/StageBoard';
import ExitCriteriaModal from './components/ExitCriteriaModal';
import EnvironmentPipeline from './components/EnvironmentPipeline';
import MilestoneTimeline from './components/MilestoneTimeline';
import RoleLegend from './components/RoleLegend';

export default function App() {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [modal, setModal] = useState(null); // 'advance' | 'review' | null
  const [reviewStage, setReviewStage] = useState(null);

  const isLastStage = currentStageIndex === stages.length - 1;

  const handleAdvanceClick = () => {
    if (isLastStage) return;
    setModal('advance');
  };

  const handleAdvance = () => {
    setCurrentStageIndex((prev) => Math.min(prev + 1, stages.length - 1));
    setModal(null);
  };

  const handleReset = () => {
    setCurrentStageIndex(0);
    setModal(null);
    setReviewStage(null);
  };

  const handleStageClick = (index) => {
    if (index < currentStageIndex) {
      setReviewStage(stages[index]);
      setModal('review');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Story Lifecycle Board
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Stage {currentStageIndex + 1} of {stages.length}
              <span className="mx-2 text-gray-300">|</span>
              <span className="font-medium text-indigo-600">
                {stages[currentStageIndex].name}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Reset
            </button>
            <button
              onClick={handleAdvanceClick}
              disabled={isLastStage}
              className={`px-5 py-2 text-sm font-bold rounded-lg transition-all ${
                isLastStage
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-300'
              }`}
            >
              {isLastStage ? 'Complete' : 'Advance \u2192'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        {/* Milestone Timeline */}
        <MilestoneTimeline />

        {/* Role Legend */}
        <RoleLegend />

        {/* Stage Board */}
        <StageBoard
          stages={stages}
          currentStageIndex={currentStageIndex}
          onStageClick={handleStageClick}
        />

        {/* Environment Pipeline */}
        <EnvironmentPipeline />
      </main>

      {/* Exit Criteria Modal (for advancing) */}
      {modal === 'advance' && (
        <ExitCriteriaModal
          stage={stages[currentStageIndex]}
          onAdvance={handleAdvance}
          onClose={() => setModal(null)}
        />
      )}

      {/* Review Modal (for completed stages) */}
      {modal === 'review' && reviewStage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
            <div className="bg-green-600 px-6 py-4">
              <h2 className="text-lg font-bold text-white">
                {reviewStage.name}
              </h2>
              <p className="text-green-200 text-sm mt-0.5">
                Completed Stage Review
              </p>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Activities
                </p>
                <ul className="space-y-1">
                  {reviewStage.activities.map((a, i) => (
                    <li key={i} className="text-sm text-gray-600 flex gap-2">
                      <span className="text-green-500">&#10003;</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Roles
                </p>
                <div className="flex flex-wrap gap-1">
                  {reviewStage.roles.map((role) => (
                    <span
                      key={role.id}
                      className="text-xs font-medium px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: role.color }}
                    >
                      {role.label}
                    </span>
                  ))}
                </div>
              </div>
              {reviewStage.environments && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    Environments
                  </p>
                  {reviewStage.environments.map((env, i) => (
                    <span
                      key={i}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded"
                    >
                      {env}
                    </span>
                  ))}
                </div>
              )}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Exit Criteria
                </p>
                {reviewStage.exitCriteria.map((c, i) => (
                  <p key={i} className="text-sm text-green-600">
                    &#10003; {c}
                  </p>
                ))}
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50 flex justify-end border-t">
              <button
                onClick={() => {
                  setModal(null);
                  setReviewStage(null);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
