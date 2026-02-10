import { useState } from 'react';
import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), title: text, achive: false }]);
    setText('');
  };
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, achive: !todo.achive } : todo
      )
    );
  };
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  const filteredTodos = todos
    .filter((todo) => {
      if (filter === 'achived') return todo.achive;
      if (filter === 'not') return !todo.achive;
      return true;
    })
    .filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="app ">
      {' '}
      <h1 className="p-4 bg-amber-700">Todo App</h1>{' '}
      <div className="input-group">
        {' '}
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo"
        />{' '}
        <button onClick={addTodo}>Add</button>{' '}
      </div>{' '}
      <input
        className="search"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />{' '}
      <div className="filters">
        {' '}
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          {' '}
          All{' '}
        </button>{' '}
        <button
          className={filter === 'achived' ? 'active' : ''}
          onClick={() => setFilter('achived')}
        >
          {' '}
          Achived{' '}
        </button>{' '}
        <button
          className={filter === 'not' ? 'active' : ''}
          onClick={() => setFilter('not')}
        >
          {' '}
          Not Achived{' '}
        </button>{' '}
      </div>{' '}
      <div className="todo-list">
        {' '}
        {filteredTodos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            {' '}
            <label className="todo-left">
              {' '}
              <input
                type="checkbox"
                checked={todo.achive}
                onChange={() => toggleTodo(todo.id)}
              />{' '}
              <span className={todo.achive ? 'done' : ''}>
                {todo.title}
              </span>{' '}
            </label>{' '}
            <button onClick={() => deleteTodo(todo.id)}>
              {' '}
              <i className="fa-solid fa-circle-minus icon"></i>{' '}
            </button>{' '}
          </div>
        ))}{' '}
      </div>{' '}
    </div>
  );
}
export default App;
