import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
function App() {
  // تحميل من localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  // حفظ التودوز
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // إضافة
  const addTodo = () => {
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: text,
      achieved: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setText('');
  };

  // تفعيل / إلغاء
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, achieved: !todo.achieved } : todo
      )
    );
  };

  // حذف
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // فلترة
  const filteredTodos = todos
    .filter((todo) => {
      if (filter === 'achieved') return todo.achieved;
      if (filter === 'not') return !todo.achieved;
      return true;
    })
    .filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div
      className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-gray-800 to-gray-900
  transition-all duration-500"
    >
      <div
        className="w-full max-w-lg p-8 rounded-2xl shadow-2xl 
    bg-gradient-to-br from-gray-800 to-gray-900
    text-white transition-all"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Todo App</h1>

        {/* Input */}
        <div className="flex gap-4 mb-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add todo..."
            className="flex-1 p-3 rounded-lg border 
        bg-gray-700 border-gray-600 text-white"
          />
          <button
            onClick={addTodo}
            className="px-6 py-3 rounded-lg 
        bg-indigo-600 hover:bg-indigo-700 
        text-white transition"
          >
            Add
          </button>
        </div>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-full mb-4 p-3 rounded-lg border 
      bg-gray-700 border-gray-600 text-white"
        />

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          {['all', 'achieved', 'not'].map((btn) => (
            <button
              key={btn}
              onClick={() => setFilter(btn)}
              className={`flex-1 py-3 rounded-lg border transition
          ${
            filter === btn
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-700 text-white'
          }`}
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Todos */}
        <div className="flex flex-col gap-4">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="flex justify-between items-center 
          p-4 rounded-xl 
          bg-gradient-to-br from-gray-700 to-gray-800"
            >
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={todo.achieved}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 accent-indigo-600"
                />
                <span
                  className={`${
                    todo.achieved ? 'line-through text-gray-400' : 'text-white'
                  } text-lg`}
                >
                  {todo.title}
                </span>
              </div>

             <button
  onClick={() => deleteTodo(todo.id)}
  className="flex items-center justify-center
  w-10 h-10 rounded-full
  bg-red-600/20 text-red-500
  hover:bg-red-600 hover:text-white
  hover:scale-110
  transition-all duration-300
  shadow-md hover:shadow-red-500/40"
>
  <FontAwesomeIcon icon={faTrash} />
</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
