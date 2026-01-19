// Импортируем тип User из внешнего файла 
import type { User } from "../typass/us";

// Описываем тип пропсов для компонента: он принимает объект user
type Props = { user: User };

// Функциональный компонент UserIt, который принимает пропсы
export default function UserIt({ user }: Props) {
  return (
    // Каждый пользователь будет отображаться как элемент списка <li>
    <li className="user-item">
      <div className="user-main">
        <span className="user-name">{user.name}</span>
        <span className="user-email">{user.email}</span>
      </div>
      <div className="user-meta">
        {/* Отображаем username с символом @ */}
        <span>@{user.username}</span>
        {/* Если у пользователя есть сайт, то выводим его после точки */}
        {user.website && <span> · {user.website}</span>}
      </div>
    </li>
  );
}
