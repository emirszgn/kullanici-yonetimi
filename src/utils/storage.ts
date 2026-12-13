import type { User } from "../interfaces/User";

const KEY = "users";

export function loadUsers(): User[] | null {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : null;
}

export function saveUsers(users: User[]) {
  localStorage.setItem(KEY, JSON.stringify(users));
}