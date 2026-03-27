import { useState } from 'react';
import Login from './Login';

function App() {
  const [user, setUser] = useState('');

  return (
    <div>
      <h1>Papelería App</h1>
      {!user ? <Login onLogin={setUser} /> : <h2>Bienvenido, {user}!</h2>}
    </div>
  );
}