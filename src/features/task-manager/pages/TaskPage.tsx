import { StatusFilter } from "../components/StatusFilter";
import { SortSelector } from "../components/SortSelector";
import { TaskTable } from "../components/TaskTable";
import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { TaskForm } from "../components/TaskForm";
import type { Task } from "../types/task";
import React from "react";

export const TasksPage: React.FC = () => {
    const { tasks, isLoading, isError } = useTasks();
    const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "completed">("all");
    const [sortField, setSortField] = useState<"id" | "todo">("id");
    const [sortOrder] = useState<"asc" | "desc">("asc");
    const [search, setSearch] = useState("");
    const [isFormOpen, setIsFormOpen] = React.useState(false);
    const [selectedTask, setSelectedTask] = React.useState<Task | null>(null);

    // Filter
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.todo.toLowerCase().includes(search.toLowerCase());
        const matchesStatus =
            statusFilter === "all"
                ? true
                : statusFilter === "completed"
                    ? task.completed
                    : !task.completed;
        return matchesSearch && matchesStatus;
    });

    // Sort
    filteredTasks.sort((a, b) => {
        const valA = sortField === "id" ? a.id : a.todo.toLowerCase();
        const valB = sortField === "id" ? b.id : b.todo.toLowerCase();
        if (valA < valB) return sortOrder === "asc" ? -1 : 1;
        if (valA > valB) return sortOrder === "asc" ? 1 : -1;
        return 0;
    });

    const handleEdit = (task: Task) => {
        setSelectedTask(task.id === 0 ? null : task);
        setIsFormOpen(true);
    };

    const handleClose = () => {
        setIsFormOpen(false);
        setSelectedTask(null);
    };


    return (
        <div className="p-4 space-y-4">

            
            {/* Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <div className="flex gap-2">
                    <StatusFilter status={statusFilter} onChange={setStatusFilter} />
                    <SortSelector sortField={sortField} onChange={setSortField} />
                </div>
            </div>

            <TaskTable tasks={filteredTasks} onEdit={handleEdit} isLoading={isLoading} isError={isError} />

            <TaskForm open={isFormOpen} onClose={handleClose} selectedTask={selectedTask} />
        </div>
    );
};
