import React from "react";
import { useTasks } from "../hooks/useTasks";
import type { Task } from "../types/task";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Loader2, PlusCircle, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";

interface TaskTableProps {
  onEdit: (task: Task) => void;
  tasks: Task[];
  isLoading:boolean,
  isError:boolean,
   // For opening edit form
}

export const TaskTable: React.FC<TaskTableProps> = ({ onEdit ,tasks,isLoading,isError}) => {
  const {  removeTask } = useTasks();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 font-medium">
        Failed to load tasks 😢
      </div>
    );
  }


  const handleDelete = async (id: number) => {
    try {
      await removeTask.mutateAsync(id);
      toast("Task deleted", {
        description: "The task was removed.",
      });
    } catch {
      toast("Error deleting task", {
        description: "Failed to delete the task.",
      });
    }
  };

  return (
    <Card className="shadow-md">
      <CardHeader className="flex justify-between items-center">
        <CardTitle className="text-xl font-semibold">Task List</CardTitle>
        <Button onClick={() => onEdit({ id: 0, todo: "", completed: false })}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Todo</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.id}</TableCell>
                  <TableCell>{task.todo}</TableCell>
                  <TableCell>
                    <Badge
                      variant={task.completed ? "default" : "secondary"}
                      className={
                        task.completed
                          ? "bg-green-500 hover:bg-green-600"
                          : "bg-gray-300 hover:bg-gray-400 text-black"
                      }
                    >
                      {task.completed ? "Completed" : "Pending"}
                    </Badge>
                  </TableCell>
                  <TableCell className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onEdit(task)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(task.id)}
                      disabled={removeTask.isPending}
                    >
                      {removeTask.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-gray-500">
                  No tasks available.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};