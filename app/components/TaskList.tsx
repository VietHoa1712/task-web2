"use client";

import { useEffect, useState } from "react";
import { Task } from "../types";
import { toggleTask, deleteTask } from "../lib/api";

export default function TaskList({
  initialTasks,
  onChanged,
}: {
  initialTasks: Task[];
  onChanged: () => void;
}) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  useEffect(() => {
    setTasks(initialTasks);
  }, [initialTasks]);

  async function handleToggle(task: Task) {
    const updated = await toggleTask(task.id, !task.completed);
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function handleDelete(id: number) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    onChanged();
  }

  if (tasks.length === 0) {
    return <p className="text-gray-400 text-center py-8">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-start gap-3 border border-gray-200 rounded-lg p-4 hover:bg-gray-50"
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => handleToggle(task)}
            className="mt-1 h-4 w-4 cursor-pointer accent-blue-600"
          />
          <div className="flex-1 min-w-0">
            <p className={`font-medium ${task.completed ? "line-through text-gray-400" : ""}`}>
              {task.title}
            </p>
            {task.description && (
              <p className="text-sm text-gray-500 mt-0.5">{task.description}</p>
            )}
          </div>
          <button
            onClick={() => handleDelete(task.id)}
            className="text-red-400 hover:text-red-600 text-sm shrink-0"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
