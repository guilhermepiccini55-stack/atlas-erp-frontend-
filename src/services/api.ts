import axios from "axios";
import type { User, CreateUserDTO, UpdateUserDTO } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8080",
});

export async function getUsers(): Promise<User[]> {
  const { data } = await api.get<User[]>("/api/users");
  return data;
}

export async function createUser(dto: CreateUserDTO): Promise<User> {
  const { data } = await api.post<User>("/api/users", dto);
  return data;
}

export async function updateUser(id: number, dto: UpdateUserDTO): Promise<User> {
  const { data } = await api.put<User>(`/api/users/${id}`, dto);
  return data;
}

export async function deleteUser(id: number): Promise<void> {
  await api.delete(`/api/users/${id}`);
}