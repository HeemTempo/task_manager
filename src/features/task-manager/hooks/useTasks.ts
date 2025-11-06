import { createTask, deleteTask, getTasks, updateTask } from "@/api/taskApi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import type { Task } from "../types/task";



export const useTasks = () => {
    const queryClient = useQueryClient();

    const { data: tasks = [], isLoading, isError } = useQuery<Task[]>({
        queryKey: ["tasks"],
        queryFn: getTasks,
    });

    const addTask = useMutation({
        mutationFn: (newTask: Partial<Task>) => createTask(newTask),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
        },
    });


    const editTask = useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<Task> }) =>
            updateTask(id, data),
        onSuccess: (updatedTask) => {
            queryClient.setQueryData<Task[]>(["tasks"], (oldTasks = []) =>
                oldTasks.map((t) => (t.id === updatedTask.id ? updatedTask : t))
            );
        },
    });

    const removeTask = useMutation({
        mutationFn: (id: number) => deleteTask(id),
        onSuccess: (_, id) => {
            queryClient.setQueryData<Task[]>(["tasks"], (oldTasks = []) =>
                oldTasks.filter((t) => t.id !== id)
            );
        },
    });



    return {
        tasks,
        isLoading,
        isError,
        addTask,
        editTask,
        removeTask,
    };
}