import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface SortSelectorProps {
  sortField: "id" | "todo";
  onChange: (field: "id" | "todo") => void;
}

export const SortSelector: React.FC<SortSelectorProps> = ({ sortField, onChange }) => {
  return (
    <Select value={sortField} onValueChange={(val) => onChange(val as "id" | "todo")}>
      <SelectTrigger className="w-32">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="id">ID</SelectItem>
        <SelectItem value="todo">Task Name</SelectItem>
      </SelectContent>
    </Select>
  );
};
