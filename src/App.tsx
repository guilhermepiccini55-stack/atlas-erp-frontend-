import { useState, useEffect, useCallback } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "./services/api";
import type { User, CreateUserDTO, UpdateUserDTO } from "./types";
import { UserModal } from "./components/UserModal";
import { DeleteModal } from "./components/DeleteModal";
import { UserCard } from "./components/UserCard";
import { Toast } from "./components/Toast";

interface ToastState {
  message: string;
  type: "success" | "error";
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const loadUsers = useCallback(async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch {
      setToast({ message: "Failed to load users. Check if the API is running.", type: "error" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  async function handleSave(data: CreateUserDTO | UpdateUserDTO) {
    if (editingUser) {
      await updateUser(editingUser.id, data as UpdateUserDTO);
      setToast({ message: "User updated successfully!", type: "success" });
    } else {
      await createUser(data as CreateUserDTO);
      setToast({ message: "User created successfully!", type: "success" });
    }
    await loadUsers();
  }

  async function handleDelete() {
    if (!deletingUser) return;
    await deleteUser(deletingUser.id);
    setToast({ message: "User deleted successfully!", type: "success" });
    await loadUsers();
  }

  function handleEdit(user: User) {
    setEditingUser(user);
    setShowUserModal(true);
  }

  function handleCloseModal() {
    setShowUserModal(false);
    setEditingUser(null);
  }

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏢</span>
            <div>
              <h1 className="text-lg font-bold text-white">Atlas ERP</h1>
              <p className="text-xs text-slate-400">User Management System</p>
            </div>
          </div>
          <button
            onClick={() => { setEditingUser(null); setShowUserModal(true); }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors flex items-center gap-2"
          >
            <span>+</span> New User
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{users.length}</p>
            <p className="text-slate-400 text-xs mt-1">Total Users</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-emerald-400">{users.length}</p>
            <p className="text-slate-400 text-xs mt-1">Active</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-indigo-400">{filtered.length}</p>
            <p className="text-slate-400 text-xs mt-1">Showing</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Users List */}
        <div className="space-y-3">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 flex items-center gap-4 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-slate-700" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-slate-700 rounded w-1/3" />
                  <div className="h-3 bg-slate-700 rounded w-1/2" />
                </div>
              </div>
            ))
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <p className="text-4xl mb-3">👤</p>
              <p className="font-medium">
                {search ? "No users found matching your search." : "No users yet. Create your first one!"}
              </p>
            </div>
          ) : (
            filtered.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEdit}
                onDelete={setDeletingUser}
              />
            ))
          )}
        </div>
      </div>

      {/* Modals */}
      {showUserModal && (
        <UserModal
          user={editingUser}
          onSave={handleSave}
          onClose={handleCloseModal}
        />
      )}

      {deletingUser && (
        <DeleteModal
          userName={deletingUser.name}
          onConfirm={handleDelete}
          onClose={() => setDeletingUser(null)}
        />
      )}

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}