import { environments } from '../data/environments';

export default function EnvironmentPipeline() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
        Environment Promotion Pipeline
      </h3>
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {environments.map((env, index) => (
          <div key={env.id} className="flex items-center gap-2 shrink-0">
            {/* Environment box */}
            <div
              className="rounded-lg border-2 px-3 py-2 min-w-[120px]"
              style={{
                borderColor: env.color,
                backgroundColor: env.color + '15',
              }}
            >
              <p
                className="text-xs font-bold"
                style={{ color: env.color }}
              >
                {env.name}
              </p>
              {env.namespaces && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {env.namespaces.map((ns) => (
                    <span
                      key={ns}
                      className="text-[9px] px-1.5 py-0.5 rounded font-medium text-white"
                      style={{ backgroundColor: env.color }}
                    >
                      {ns}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Arrow connector */}
            {index < environments.length - 1 && (
              <svg
                className="w-6 h-6 text-gray-300 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
