import { useState, useEffect } from 'react';

export default function ExitCriteriaModal({ stage, onAdvance, onClose }) {
  const [checked, setChecked] = useState(
    () => stage.exitCriteria.map(() => false)
  );

  useEffect(() => {
    setChecked(stage.exitCriteria.map(() => false));
  }, [stage]);

  const allChecked = checked.every(Boolean);

  const toggle = (index) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-indigo-600 px-6 py-4">
          <h2 className="text-lg font-bold text-white">
            Advance from: {stage.name}
          </h2>
          <p className="text-indigo-200 text-sm mt-0.5">
            Complete all exit criteria to proceed
          </p>
        </div>

        {/* Checklist */}
        <div className="px-6 py-4 space-y-3">
          {stage.exitCriteria.map((criteria, i) => (
            <label
              key={i}
              className={`flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                checked[i]
                  ? 'border-green-400 bg-green-50'
                  : 'border-gray-200 bg-gray-50 hover:border-gray-300'
              }`}
            >
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => toggle(i)}
                className="mt-0.5 w-4 h-4 rounded text-green-600 focus:ring-green-500 accent-green-600"
              />
              <span
                className={`text-sm ${
                  checked[i]
                    ? 'text-green-700 font-medium'
                    : 'text-gray-600'
                }`}
              >
                {criteria}
              </span>
            </label>
          ))}
        </div>

        {/* Actions */}
        <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onAdvance}
            disabled={!allChecked}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${
              allChecked
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-300'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Advance &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
