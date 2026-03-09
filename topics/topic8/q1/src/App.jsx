import React from 'react';
import './App.css';

const users = [
  { id: 1, name: "Ali", role: "Software Engineer", avatar: "https://placehold.co/150x150/e2e8f0/475569?text=A" },
  { id: 2, name: "Fatima", role: "Product Manager", avatar: "https://placehold.co/150x150/e2e8f0/475569?text=F" },
  { id: 3, name: "Usman", role: "UI/UX Designer", avatar: "https://placehold.co/150x150/e2e8f0/475569?text=U" },
  { id: 4, name: "Ayesha", role: "Data Scientist", avatar: "https://placehold.co/150x150/e2e8f0/475569?text=A" },
  { id: 5, name: "Bilal", role: "QA Engineer", avatar: "https://placehold.co/150x150/e2e8f0/475569?text=B" },
  { id: 6, name: "Anas", role: "DevOps Engineer", avatar: "https://placehold.co/150x150/e2e8f0/475569?text=A" },
];

function App() {
  return (
    <div className="container">
      <div className="grid">
        {users.map(user => (
          <div key={user.id} className="card">
            <img src={user.avatar} alt={user.name} className="avatar" />
            <h3 className="name">{user.name}</h3>
            <p className="role">{user.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;


