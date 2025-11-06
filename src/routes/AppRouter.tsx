import { TasksPage } from "@/features/task-manager/pages/TaskPage";
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";


export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to /tasks */}
        <Route path="/" element={<Navigate to="/tasks" replace />} />
        <Route path="/tasks" element={<TasksPage />} />
      </Routes>
    </BrowserRouter>
  );
};
