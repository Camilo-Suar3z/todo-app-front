"use client";

import { Task } from "@/app/types/task";

interface Props {
  task: Task;
  onDelete: (id: number) => void;
}

const priorityColors = {
  LOW: "bg-green-100 text-green-800",
  MEDIUM: "bg-yellow-100 text-yellow-800",
  HIGH: "bg-red-100 text-red-800",
};
const statusText = {
  PENDING: "Pending",
  IN_PROGRESS: "In Progress",
  DONE: "Completed",
};

export default function TaskCard({ task, onDelete }: Props) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold">{task.title}</h3>
        <span
          className={`px-2 py-1 rounded text-sm ${priorityColors[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="text-gray-600 mt-2">{task.description}</p>
      )}

      <div className="flex justify-between items-center mt-4 text-sm">
        <span className="text-gray-500">
          Vence: {new Date(task.dueDate).toLocaleDateString()}
        </span>
        <span className="text-gray-500">{statusText[task.status]}</span>
      </div>

      <div className="flex gap-2 mt-4">
        <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
          Editar
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
