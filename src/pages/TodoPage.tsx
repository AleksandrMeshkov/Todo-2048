import {useState} from 'react'
import type { Todo } from '../types'
import '../App.css'

export function TodoPage() {
    const [todos, setTodos] = useState<Todo[]>([]);

  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() === '') return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    }

    setTodos([...todos, newTodo]);
    setInputValue('')
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }
  
  const deliteTodo = ( id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const clearAll = () => {
    setTodos([]);
  }

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

        <div className="input-section">
          <input
            type = "text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Что нужно сделать?"
          />
          <button onClick={addTodo}>Добавить</button>
          <button onClick={clearAll}>Очистить все</button>
        </div>

        <ul className="todo-list">
          {todos.map(todo => (
            <li key = {todo.id} className={todo.completed ? 'completed' : ''}>
              <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
              <button onClick={() => deliteTodo(todo.id)}>Удалить</button>
            </li>
          ))}
        </ul>
    </div>
  )
}

