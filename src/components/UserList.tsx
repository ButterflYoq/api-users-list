import { useEffect, useState } from "react"; 
// Импортируем хуки React: useState для состояния, useEffect для побочных эффектов

import type { User } from "../typass/us"; 
// Импортируем тип User, чтобы строго типизировать данные пользователей

import UserIt from "./UserIt"; 
// Импортируем компонент для отображения 1 пользователя

import "../styles/UsIt.css"; 

export default function UserList() {
  // Состояния компонента:
  const [users, setUsers] = useState<User[]>([]); // список пользователей
  const [loading, setLoading] = useState(true);   // индикатор загрузки
  const [error, setError] = useState("");         // сообщение об ошибке
  const [search, setSearch] = useState("");       // строка поиска

  // useEffect выполняется один раз при монтировании компонента
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users") // запрос к API
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка загрузки");
        return res.json(); // преобразуем ответ в JSON
      })
      .then((data) => setUsers(data)) // сохраняем пользователей в состояние
      .catch((err) => setError(err.message)) // если ошибка — записываем её
      .finally(() => setLoading(false)); // в любом случае выключаем "загрузка"
  }, []);

  // Фильтрация пользователей по имени (поиск)
  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  // Если идёт загрузка — показываем сообщение
  if (loading) return <p>Загрузка...</p>;
  // Если ошибка — показываем её
  if (error) return <p>Ошибка: {error}</p>;

  // Основной рендер
  return (
    <div className="user-list">
      {/* Поле поиска */}
      <input
        type="text"
        placeholder="Поиск по имени..."
        value={search}
        onChange={(e) => setSearch(e.target.value)} // обновляем состояние поиска
        className="search-input"
      />
      {/* Список пользователей */}
      <ul className="user-list-ul">
        {filtered.map((u) => (
          <UserIt key={u.id} user={u} /> 
          // Для каждого пользователя рендерим компонент UserIt
        ))}
      </ul>
    </div>
  );
}
