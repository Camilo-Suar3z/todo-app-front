import { Task } from "@/app/types/task";

const API_URL = "https://to-do-list-spring-boot-x610.onrender.com/api/v1";

export const taskService = {
  // Get / tasks

  getAll: async (): Promise<Task[]> => {
    try {
      const res = await fetch(`${API_URL}/tasks`);
      const data = await res.json();
      console.log("🔍 API response:", data); // ← Log para depurar
      return data.content || []; // Spring Boot devuelve { content: [...] }
    } catch (error) {
      console.error("Error en getAll:", error);
      return []; // ← Siempre devuelve array aunque falle
    }
  },

  // get task/{id}
  getById: async (): Promise<Task[]> => {
    const res = await fetch(`${API_URL}/tasks/{id}`);
    return res.json();
  },

  //post /task

  create: async (task: Omit<Task, "id">): Promise<Task> => {
    const res = await fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });
    return res.json();
  },

  // PUT /tasks/{id}

  update: async (id: number, task: Partial<Task>): Promise<Task> => {
    const res = await fetch("${API_URL}/tasks/${id}", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });
    return res.json();
  },
  //DELETE tasks/{id}

  delete: async (id: number): Promise<void> => {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: "DELETE",
    });
  },
};
