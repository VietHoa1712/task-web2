"use client";

import { useCallback, useEffect, useState } from "react";
import { Task } from "../types";
import { getTasks } from "../lib/api";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setError(null);
      const data = await getTasks();
      setTasks(data);
    } catch {
      setError("Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Task Manager</h1>
        <p className="text-gray-500 text-sm mb-8">
          Next.js 15 + Prisma + Supabase — Vercel Demo
        </p>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <TaskForm onCreated={fetchTasks} />

          {loading && <p className="text-gray-400 text-center py-4">Loading...</p>}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
              {error}
            </div>
          )}
          {!loading && !error && (
            <TaskList initialTasks={tasks} onChanged={fetchTasks} />
          )}
        </div>
      </div>
    </main>
  );
}
