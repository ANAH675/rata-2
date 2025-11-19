import { Todo } from './types/Todo';

const API_URL = 'http://localhost:5000/api/todos';

const getToken = (): string | null => {
  const user = localStorage.getItem('user');
  if (!user) return null;

  try {
    const parsed = JSON.parse(user);
    return parsed.token || null;
  } catch {
    return null;
  }
};

const checkResponse = async (res: Response) => {
  if (!res.ok) {
    const errorData = await res.json();
    console.error('API error response:', errorData);
    throw new Error(errorData.error || 'Error en la petición');
  }
  return res.json();
};

export const getTodos = async (): Promise<Todo[]> => {
  const token = getToken();
  if (!token) throw new Error('No autorizado, token no encontrado');

  const res = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  });
  return checkResponse(res);
};

export const addTodo = async (title: string): Promise<Todo> => {
  const token = getToken();
  if (!token) throw new Error('No autorizado, token no encontrado');

  const bodyData = JSON.stringify({ title });

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: bodyData
  });

  if (!res.ok) {
    const errorData = await res.json();
    console.error('Error response from API:', errorData);
    throw new Error('Error al agregar todo');
  }
  return res.json();
};

export async function updateTodo(id: string, text: string, completed?: boolean): Promise<Todo> {
  const token = getToken();
  if (!token) throw new Error('No autorizado, token no encontrado');

  const body: any = { title: text };
  if (typeof completed === 'boolean') {
    body.completed = completed;
  }

  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errorData = await res.json();
    console.error("Error al actualizar todo:", errorData);
    throw new Error("Error al actualizar todo");
  }

  return await res.json();
}

export const deleteTodo = async (id: string): Promise<void> => {
  const token = getToken();
  if (!token) throw new Error('No autorizado, token no encontrado');

  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  await checkResponse(res);
};
