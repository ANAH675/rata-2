import { useState } from 'react';
import { Todo } from '../types/Todo';

interface Props {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleSave = () => {
    if (editText.trim() === '') return;
    if (editText === todo.title) {
      setIsEditing(false);
      return;
    }
    onEdit(todo._id, editText);
    setIsEditing(false);
  };

  return (
    <li className="w-full px-4 py-2">
      <div
        className="flex bg-pink-50 rounded-3xl shadow-lg border border-pink-300 p-6"
      >
        {/* Checkbox + Título o input */}
        <div className="flex-1 mr-4">
          <label className="flex items-start gap-4 w-full">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo._id, !todo.completed)}
              className="mt-1 h-6 w-6 cursor-pointer text-pink-600 bg-pink-100 border-pink-300 rounded-full focus:ring-pink-400 focus:ring-2 transition"
            />

            <div className="flex-1">
              {isEditing ? (
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  rows={2}
                  className="w-full resize-none bg-white border border-pink-300 rounded-xl px-4 py-2 text-pink-800 text-base focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                />
              ) : (
                <span
                  className={`text-lg font-semibold break-words ${
                    todo.completed ? 'line-through text-pink-300' : 'text-pink-700'
                  }`}
                >
                  {todo.title}
                </span>
              )}
            </div>
          </label>
        </div>

        {/* Botones fijos y bonitos */}
        <div className="flex flex-col justify-center gap-2">
          {isEditing ? (
            <button
              onClick={handleSave}
              className="bg-pink-300 hover:bg-pink-400 text-white rounded-full px-3 py-2 shadow transition"
              title="Guardar"
            >
              💾
            </button>
          ) : (
            <button
              onClick={() => {
                setIsEditing(true);
                setEditText(todo.title); // Asegura que el texto sea el actual
              }}
              className="bg-pink-200 hover:bg-pink-300 text-white rounded-full px-3 py-2 shadow transition"
              title="Editar"
            >
              ✏️
            </button>
          )}

          <button
            onClick={() => onDelete(todo._id)}
            className="bg-pink-200 hover:bg-pink-300 text-white rounded-full px-3 py-2 shadow transition"
            title="Eliminar"
          >
            🗑️
          </button>
        </div>
      </div>
    </li>
  );
}
