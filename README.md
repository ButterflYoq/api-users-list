# User's List (API)

## 📌 Overview
This is a tutorial project built with **Vite + React + TypeScript**.  
It fetches a list of users from the public API [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) and displays them as cards.  
The app includes a search bar to filter users by name and responsive design for different screen sizes.

---

## 🚀 Features
- Fetch users from API
- Display user details (name, email, username, website)
- Search users by name (case-insensitive)
- Responsive design for mobile and desktop

---

## 🛠️ Technologies
- **Vite** — fast build tool
- **React** — component-based UI
- **TypeScript** — strict typing
- **CSS** — responsive styling

---

## ⚙️ Installation & Run
```bash
# Clone the repository
git clone https://github.com/<username>/api-users-list.git
cd api-users-list

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```
---

## 📂 Project Structure
```
src/
 ├─ components/
 │   ├─ UserList.tsx   # Fetches and filters users
 │   └─ UserIt.tsx     # Renders a single user card
 ├─ typass/
 │   └─ us.ts          # User type definition
 ├─ styles/
 │   └─ UsIt.css       # Styles for user list and cards
 ├─ App.tsx            # Root component
 └─ main.tsx           # Entry point
```

### 📚 Explanation
- **UserList.tsx** → fetches users from API and filters them
- **UserIt.tsx** → renders a single user card
- **us.ts** → defines the `User` type
- **UsIt.css** → styles for user list and cards
- **App.tsx** → root component
- **main.tsx** → entry point

---

## 🔍 Code Examples

### User Type
```ts
export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
};
```
### UserList
```tsx
import { useEffect, useState } from "react";
import type { User } from "../typass/us";
import UserIt from "./UserIt";
import "../styles/UsIt.css";

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load users");
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="user-list">
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
      <ul className="user-list-ul">
        {filtered.map((u) => (
          <UserIt key={u.id} user={u} />
        ))}
      </ul>
    </div>
  );
}```