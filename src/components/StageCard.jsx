import StoryToken from './StoryToken';

export default function StageCard({
  stage,
  status,
  isCurrent,
  onClick,
}) {
  const statusStyles = {
    completed: 'border-green-400 bg-green-50',
    current: 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200',
    upcoming: 'border-gray-200 bg-white opacity-60',
  };

  const headerStyles = {
    completed: 'bg-green-500',
    current: 'bg-indigo-600',
    upcoming: 'bg-gray-300',
  };

  return (
    <div
      className={`relative flex flex-col rounded-xl border-2 shadow-sm transition-all duration-300 min-w-[200px] max-w-[220px] cursor-pointer hover:shadow-md ${statusStyles[status]}`}
      onClick={onClick}
    >
      {isCurrent && <StoryToken />}

      {/* Stage number + name header */}
      <div
        className={`px-3 py-2 rounded-t-[10px] ${headerStyles[status]}`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold ${
              status === 'upcoming'
                ? 'bg-gray-400 text-white'
                : 'bg-white/30 text-white'
            }`}
          >
            {stage.id}
          </span>
          <h3 className="text-xs font-bold text-white truncate">
            {stage.name}
          </h3>
        </div>
        {stage.subtitle && (
          <p className="text-[10px] text-white/80 mt-0.5 ml-7">
            {stage.subtitle}
          </p>
        )}
      </div>

      {/* Body */}
      <div className="px-3 py-2 flex-1 flex flex-col gap-2">
        {/* Activities */}
        <div>
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
            Activities
          </p>
          <ul className="space-y-0.5">
            {stage.activities.map((a, i) => (
              <li
                key={i}
                className="text-[11px] text-gray-600 leading-tight flex gap-1"
              >
                <span className="text-gray-300 mt-px">&#8226;</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Environments */}
        {stage.environments && (
          <div>
            <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Environments
            </p>
            {stage.environments.map((env, i) => (
              <span
                key={i}
                className="inline-block text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded mr-1 mb-0.5"
              >
                {env}
              </span>
            ))}
          </div>
        )}

        {/* Roles */}
        <div>
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
            Roles
          </p>
          <div className="flex flex-wrap gap-1">
            {stage.roles.map((role) => (
              <span
                key={role.id}
                className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: role.color }}
              >
                {role.label}
              </span>
            ))}
          </div>
        </div>

        {/* Exit Criteria */}
        <div className="mt-auto pt-1 border-t border-gray-100">
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
            Exit Criteria
          </p>
          {stage.exitCriteria.map((c, i) => (
            <p key={i} className="text-[10px] text-gray-500 italic">
              {status === 'completed' ? '\u2705' : '\u2B55'} {c}
            </p>
          ))}
        </div>
      </div>

      {/* Status indicator */}
      {status === 'completed' && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow">
          <svg
            className="w-3.5 h-3.5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      )}

      {stage.isSpecial && (
        <div className="absolute -top-2 -left-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center shadow text-white text-[10px] font-bold">
          !
        </div>
      )}
    </div>
  );
}
