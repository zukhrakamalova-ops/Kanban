import { createInstance } from "~entities/axios/Axios";

import type { Task, TaskRequest } from "./Task.type";

const axiosAuthInstance = createInstance({});

/**
* ! description of all request to backend
* =====
* Create a new task.
* @param task A TaskRequest payload
* @returns An axios promise that resolves to the created Task
*/
 
export const createTask = (task: TaskRequest) =>
	axiosAuthInstance.post<Task>("tasks", task);

/**
* Get all tasks from the backend.
* @returns an axios promise that resolves to a Task array.
 * 
 */
export const getAllTasks = () =>
	axiosAuthInstance.get<Task[]>("tasks");

/**
 * Get task by id.
 * @param id id of task
 */
export const getTaskById = (id: number) =>
	axiosAuthInstance.get<Task>(`tasks/${id}`);

/**
 * Update task by id.
 * @param id id of task
 * @param task body request
 */
export const putTaskById = (id: number, task: TaskRequest) =>
	axiosAuthInstance.put<Task>(`tasks/${id}`, task);

/**
 * Delete task by id.
 * @param id id task
 */
export const deleteTaskById = (id: number) =>
	axiosAuthInstance.delete(`tasks/${id}`);
