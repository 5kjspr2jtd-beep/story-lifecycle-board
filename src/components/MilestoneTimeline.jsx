import { milestones } from '../data/milestones';

export default function MilestoneTimeline() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm px-4 py-3">
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
        Iteration Milestones
      </h3>
      <div className="relative h-12">
        {/* Timeline bar */}
        <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 rounded-full" />

        {milestones.map((ms) => (
          <div
            key={ms.id}
            className="absolute group"
            style={{ left: `${ms.position * 100}%`, top: 0 }}
          >
            {/* Marker */}
            <div className="w-3 h-3 rounded-full bg-indigo-500 border-2 border-white shadow -translate-x-1/2 mt-2.5" />

            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-20">
              <div className="bg-gray-900 text-white text-[10px] rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                <p className="font-bold">{ms.label}</p>
                <p className="text-gray-300 mt-0.5">{ms.description}</p>
              </div>
              <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1" />
            </div>

            {/* Label */}
            <p className="text-[9px] text-gray-500 font-medium mt-1.5 -translate-x-1/2 whitespace-nowrap">
              {ms.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
