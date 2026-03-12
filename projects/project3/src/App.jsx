
import { useState } from 'react';
import './App.css';
import Card from "./components/Card";
import Registration from "./pages/Registration";

function App() {
  const [users, setUsers] = useState([]);

  const addUser = (newUser) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
  };

  return (
    <div className="app-container">
      <Registration onAddUser={addUser} />
      <div className="cards-display">
        {users.length === 0 ? (
          <p style={{ textAlign: 'center' }}>No users added yet.</p>
        ) : (
          <div className="cards-list">
            {users.map((user) => (
              <Card key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
