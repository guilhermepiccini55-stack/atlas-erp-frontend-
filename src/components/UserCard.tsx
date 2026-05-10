import type { User } from "../types";

interface Props {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function getColor(id: number): string {
  const colors = [
    "bg-indigo-500",
    "bg-violet-500",
    "bg-emerald-500",
    "bg-blue-500",
    "bg-rose-500",
    "bg-amber-500",
  ];
  return colors[id % colors.length];
}

export function UserCard({ user, onEdit, onDelete }: Props) {
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 flex items-center gap-4 hover:border-slate-600 transition-colors">
      <div className={`${getColor(user.id)} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
        {getInitials(user.name)}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-white font-medium truncate">{user.name}</p>
        <p className="text-slate-400 text-sm truncate">{user.email}</p>
      </div>

      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={() => onEdit(user)}
          className="bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(user)}
          className="bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-xs px-3 py-1.5 rounded-lg transition-colors border border-red-500/20"
        >
          Delete
        </button>
      </div>
    </div>
  );
}