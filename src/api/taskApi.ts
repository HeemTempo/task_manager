import type { Task } from "@/features/task-manager/types/task";
import axiosClient from "./axiosClient";



export const getTasks = async ():Promise<Task[]> =>{
    const response=await axiosClient.get("/todos");
    return response.data.todos;
};

export const getTask = async (id:number): Promise <Task> =>{
    const response= await axiosClient.get(`/todos/${id}`);
    return response.data;
};

export const createTask = async (task :Partial<Task>): Promise <Task> =>{

    const payload = {
    ...task,
    userId: 1, // hardcoded for demo; can be dynamic later
  };
    const response = await axiosClient.post("/todos/add",payload);
    return response.data
};

export const updateTask = async (id:number,task :Partial<Task>): Promise <Task> =>{
    const response = await axiosClient.put(`/todos/${id}`,task);
    return response.data;
};

export const deleteTask = async (id:number)=>{
    await axiosClient.delete(`/todos/${id}`)
}