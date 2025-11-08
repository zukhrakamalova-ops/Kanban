import { create } from "zustand";

import type { TaskState } from "./Task.type";

/**
 * ! for single storage of info
* A simple task standby.
*
* Exports:
* - tasks: the current list or undefined at load time
* - setTasks: replace the task list
* - reset: clear the list
 * 
 */
export const useTaskStore = create<TaskState>()(set => ({
	tasks: undefined,
	setTasks: newTasks => set(() => ({ tasks: newTasks })),
	reset: () => set({ tasks: undefined }),
}));
