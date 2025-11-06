/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useTasks } from "../hooks/useTasks";
import type { Task } from "../types/task";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Checkbox } from "@/components/ui/checkbox";

// ✅ Validation schema
const taskSchema = z.object({
  todo: z.string().min(3, "Task must be at least 3 characters long"),
  completed: z.boolean(),
});

// ✅ Type inferred from schema
type TaskFormData = z.infer<typeof taskSchema>;

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  selectedTask?: Task | null;
}

export const TaskForm: React.FC<TaskFormProps> = ({ open, onClose, selectedTask }) => {
  const { addTask, editTask } = useTasks();

  // ✅ setup react-hook-form
  const form = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      todo: "",
      completed: false,
    },
  });

  // ✅ pre-fill form values when editing
  useEffect(() => {
    if (selectedTask) {
      form.reset({
        todo: selectedTask.todo,
        completed: selectedTask.completed,
      });
    }
  }, [selectedTask, form]);

  // ✅ handle form submit
  const onSubmit = async (data: TaskFormData) => {
    try {
      if (selectedTask && selectedTask.id) {
        await editTask.mutateAsync({
          id: selectedTask.id,
          data,
        });
        toast("✅ Task updated", { description: "Your changes were saved." });
      } else {
        await addTask.mutateAsync(data);
        toast("🎉 Task created", { description: "New task added successfully." });
      }
      onClose();
    } catch (error) {
      toast("❌ Error", { description: "Something went wrong. Please try again!" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{selectedTask ? "Edit Task" : "Add New Task"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="todo">Task</Label>
            <Input
              id="todo"
              placeholder="Enter your task..."
              {...form.register("todo")}
            />
            {form.formState.errors.todo && (
              <p className="text-sm text-red-500">
                {form.formState.errors.todo.message}
              </p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="completed"
              checked={form.watch("completed")}
              onCheckedChange={(checked) => form.setValue("completed", !!checked)}
            />
            <Label htmlFor="completed">Completed</Label>
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={addTask.isPending || editTask.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={addTask.isPending || editTask.isPending}
            >
              {addTask.isPending || editTask.isPending
                ? "Saving..."
                : selectedTask
                ? "Update"
                : "Create"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};