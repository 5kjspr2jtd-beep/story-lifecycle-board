import { ROLES } from '../data/stages';

const allRoles = Object.values(ROLES);

export default function RoleLegend() {
  return (
    <div className="flex flex-wrap items-center gap-4 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-100">
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        Roles
      </span>
      {allRoles.map((role) => (
        <div key={role.id} className="flex items-center gap-1.5">
          <span
            className="w-3 h-3 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: role.color }}
          />
          <span className="text-xs font-medium text-gray-700">
            {role.label}
          </span>
        </div>
      ))}
    </div>
  );
}
