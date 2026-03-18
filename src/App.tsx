import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import { TodoPage } from "./pages/TodoPage"
import { Game2048 } from "./pages/Game2048"

const HomePage = () => <h1>Добро пожаловать в Todo List App!</h1>

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '20px', gap: '10px', display: 'flex' }}>
        <Link to="/">Главная</Link>
        <Link to="/todo">Список задач</Link>
        <Link to="/game">Игра 2048</Link>
      </nav>

      <hr />

      {}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todo" element={<TodoPage />} />
        <Route path="/game" element={<Game2048 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App