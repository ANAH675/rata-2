export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
  userId: string; 
}

export interface TodoList extends Array<Todo> {}

export interface User {
  _id: string;
  nombre: string;
  usuario: string;
  email: string;
  
  token?: string;
}

interface Props {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;  // 👈 nuevo
}

