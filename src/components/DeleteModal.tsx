interface Props {
  userName: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}

export function DeleteModal({ userName, onConfirm, onClose }: Props) {
  async function handleConfirm() {
    await onConfirm();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-40 p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 w-full max-w-sm space-y-4">
        <div className="text-center space-y-2">
          <p className="text-4xl">🗑️</p>
          <h2 className="text-white font-semibold text-lg">Delete User</h2>
          <p className="text-slate-400 text-sm">
            Are you sure you want to delete <span className="text-white font-medium">{userName}</span>? This action cannot be undone.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleConfirm}
            className="flex-1 bg-red-600 hover:bg-red-500 text-white font-semibold py-2.5 rounded-xl transition-colors"
          >
            Delete
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2.5 rounded-xl transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}