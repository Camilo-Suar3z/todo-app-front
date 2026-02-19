export type Priority = "LOW" | "MEDIUM" | "HIGH";

export type Status = "PENDING" | "IN_PROGRESS" | "DONE";

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: string;
}

export type TaskFormData = {
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  dueDate: string;
};
