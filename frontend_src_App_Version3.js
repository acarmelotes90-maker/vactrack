import React, { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [vaccines, setVaccines] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('/api/users').then(res => res.json()).then(setUsers);
    fetch('/api/vaccines').then(res => res.json()).then(setVaccines);
  }, []);

  useEffect(() => {
    if (selectedUser) {
      fetch(`/api/vaccinations/${selectedUser}`).then(res => res.json()).then(setEvents);
    }
  }, [selectedUser]);

  return (
    <div>
      <h1>Vaccination Tracker</h1>
      <select onChange={e => setSelectedUser(e.target.value)}>
        <option value="">Select User</option>
        {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
      </select>
      <ul>
        {events.map(ev => (
          <li key={ev._id}>
            {ev.vaccine.name} - Dose {ev.dose_number} on {new Date(ev.date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;