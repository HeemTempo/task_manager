import React from "react";
import { Button } from "./ui/button";

interface StatusFilterProps {
  status: "all" | "pending" | "completed";
  onChange: (status: "all" | "pending" | "completed") => void;
}

export const StatusFilter: React.FC<StatusFilterProps> = ({ status, onChange }) => {
  return (
    <div className="flex gap-2">
      <Button
        variant={status === "all" ? "default" : "outline"}
        onClick={() => onChange("all")}
      >
        All
      </Button>
      <Button
        variant={status === "pending" ? "default" : "outline"}
        onClick={() => onChange("pending")}
      >
        Pending
      </Button>
      <Button
        variant={status === "completed" ? "default" : "outline"}
        onClick={() => onChange("completed")}
      >
        Completed
      </Button>
    </div>
  );
};
