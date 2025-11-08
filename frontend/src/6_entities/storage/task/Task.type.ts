/**
* ! description of all entities coming from backend
*  
* Acceptable task priority values. These keys are used as column IDs
* on the Kanban board and must remain stable.
*/

export type TaskPriority = "urgent_important" | "urgent_not_important" | "important_not_urgent"
	| "not_important_not_urgent";

/**
* The task form returned by the backend.
* All date fields are represented as ISO strings.
*/

export interface Task {
	id: number;
	title: string;
	description: string;
	priority: TaskPriority;
	deadline: string;
	created_at: string;
	updated_at: string;
}

/**
 * Request body, used for creation/update of the taks at backend.
 * Field `deadline` must be ISO-row date/time.
 */
export interface TaskRequest {
	title: string;
	description: string;
	priority: TaskPriority;
	deadline: string;
}

/**
* The local store form used by zustand in the application.
* - `tasks` may be undefined at load time
* - `setTasks` replaces the current list of tasks
* - `reset` clears the store
 * 
 */
export interface TaskState {
	tasks: Task[] | undefined;
	setTasks: (tasks: Task[]) => void;
	reset: () => void;
}
