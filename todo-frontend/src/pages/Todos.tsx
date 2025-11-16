import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import API from '../api/client';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

type Todo = { _id: string; title: string; description?: string; completed: boolean };

const fetchTodos = async () => {
  const res = await API.get('/todos');
  return res.data as Todo[];
};

export default function Todos() {
  const qc = useQueryClient();

  const { data: todos } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
    retry: false,
  });

  const createMutation = useMutation({
    mutationFn: (payload: any) => API.post('/todos', payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] }),
  });

  const updateMutation = useMutation({
    mutationFn: (p: any) => API.put(`/todos/${p.id}`, p.body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => API.delete(`/todos/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] }),
  });

  const { register, handleSubmit, reset } = useForm<{ title: string; description?: string }>();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState<string>('');

  const onCreate = (data: any) => {
    createMutation.mutate(data);
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-center mb-6">Your Todos</h1>

       
        <form onSubmit={handleSubmit(onCreate)} className="flex gap-3 mb-6">
          <input
            {...register('title')}
            placeholder="Enter a new todo..."
            className="flex-1 border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Add
          </button>
        </form>

     
        <ul className="flex flex-col gap-3">
          {todos?.map((t) => (
            <li
              key={t._id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded border"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() =>
                    updateMutation.mutate({
                      id: t._id,
                      body: { completed: !t.completed },
                    })
                  }
                  className="h-5 w-5 accent-blue-600 cursor-pointer"
                />

                {editingId === t._id ? (
                  <input
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    className="border-b border-gray-400 focus:outline-none"
                  />
                ) : (
                  <span
                    className={`${t.completed ? 'line-through text-gray-500' : ''} cursor-pointer`}
                    onDoubleClick={() => {
                      setEditingId(t._id);
                      setEditingTitle(t.title);
                    }}
                  >
                    {t.title}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                {editingId === t._id && (
                  <button
                    onClick={() => {
                      updateMutation.mutate({ id: t._id, body: { title: editingTitle } });
                      setEditingId(null);
                    }}
                    className="text-green-600 hover:text-green-800 cursor-pointer text-sm"
                  >
                    Save
                  </button>
                )}

                {editingId === t._id && (
                  <button
                    onClick={() => setEditingId(null)}
                    className="text-gray-500 hover:text-gray-700 cursor-pointer text-sm"
                  >
                    Cancel
                  </button>
                )}

                <button
                  onClick={() => deleteMutation.mutate(t._id)}
                  className="text-red-600 hover:text-red-800 cursor-pointer transition text-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
