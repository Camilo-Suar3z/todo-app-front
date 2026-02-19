"use client";

import { useEffect, useState } from "react";
import { taskService } from "@/app/services/api";
import { Task } from "@/app/types/task";
import TaskCard from "@/app/components/TaskCard";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await taskService.getAll();
      console.log("📦 Datos recibidos:", data); // ← VER QUÉ LLEGA
      console.log("📏 Es array?", Array.isArray(data)); // ← VERIFICAR
      setTasks(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Eliminar tarea?")) {
      await taskService.delete(id);
      setTasks(tasks.filter((t) => t.id !== id));
    }
  };

  if (loading) return <div className="text-center p-8">Cargando...</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Mis Tareas</h1>
        <a
          href="/tasks/new"
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          + Nueva Tarea
        </a>
      </div>

      {tasks.length === 0 ? (
        <p className="text-center text-gray-500">No hay tareas. ¡Crea una!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
