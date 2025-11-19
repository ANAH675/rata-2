import { useEffect, useState } from 'react';
import { Todo } from './types/Todo';
import TodoItem from './components/TodoItem';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import { getTodos, addTodo, updateTodo, deleteTodo } from './api';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [user, setUser] = useState<any>(null);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser && parsedUser.token) {
          setUser(parsedUser);
        } else {
          setUser(null);
        }
      } catch (e) {
        console.error('Error parsing user from localStorage', e);
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadTodos();
    }
  }, [user]);

  const loadTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTodo = async () => {
    if (newTodo.trim() === '') return;
    try {
      const todo = await addTodo(newTodo);
      setTodos([...todos, todo]);
      setNewTodo('');
    } catch (err) {
      console.error('Error al agregar todo:', err);
    }
  };

  const handleToggle = async (id: string, completed: boolean) => {
    try {
      const todo = todos.find(t => t._id === id);
      if (!todo) return;

      const updated = await updateTodo(id, todo.title, completed); // ✅ PASA title y completed
      setTodos(todos.map(t => (t._id === id ? updated : t)));
    } catch (err) {
      console.error('Error al actualizar todo:', err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter(t => t._id !== id));
    } catch (err) {
      console.error('Error al eliminar todo:', err);
    }
  };

  const handleEdit = async (id: string, newText: string) => {
    try {
      const updated = await updateTodo(id, newText); // ✅ Solo title
      setTodos(todos.map(t => (t._id === id ? updated : t)));
    } catch (err) {
      console.error('Error al editar todo:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setTodos([]);
  };

  const handleAuthSuccess = (userData: any) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50 p-4">
        <div className="bg-pink-100 shadow-lg rounded-3xl p-8 w-full max-w-md text-center border border-pink-300">
          {showRegister ? (
            <>
              <RegisterForm onRegisterSuccess={handleAuthSuccess} />
              <p className="mt-6 text-sm text-pink-700 font-semibold">
                ¿Ya tienes cuenta?{' '}
                <button
                  className="text-pink-500 hover:text-pink-700 underline"
                  onClick={() => setShowRegister(false)}
                >
                  Inicia sesión
                </button>
              </p>
            </>
          ) : (
            <>
              <LoginForm onLoginSuccess={handleAuthSuccess} />
              <p className="mt-6 text-sm text-pink-700 font-semibold">
                ¿No tienes cuenta?{' '}
                <button
                  className="text-pink-500 hover:text-pink-700 underline"
                  onClick={() => setShowRegister(true)}
                >
                  Regístrate
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

    return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-2xl bg-pink-100 rounded-3xl shadow-xl p-8 border border-pink-300">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-pink-600 tracking-wide">
  To-do App 🌸
</h1>
 
          <div className="flex items-center space-x-6">
            <span className="text-pink-700 font-medium">Hola, {user.nombre} 💖</span>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-pink-700 border border-pink-400 rounded-full hover:bg-pink-300 transition shadow-sm"
            >
              <i className="fas fa-sign-out-alt mr-2"></i> Salir
            </button>
          </div>
        </header>

        {/* Input + Agregar */}
        <div className="flex mb-8 shadow-inner rounded-full overflow-hidden border border-pink-300 focus-within:ring-4 focus-within:ring-pink-400 transition">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Escribe una tarea..."
            className="flex-1 px-6 py-3 text-pink-700 placeholder-pink-400 bg-pink-50 focus:outline-none text-lg font-semibold"
          />
          <button
            onClick={handleAddTodo}
            className="flex items-center px-6 py-3 bg-pink-400 text-white font-bold hover:bg-pink-500 transition"
          >
            <i className="fas fa-plus mr-3"></i> Añadir
          </button>
        </div>

        {/* Lista de tareas */}
        <ul className="grid grid-cols-2 gap-6">
          {Array.isArray(todos) &&
            todos.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
