import React, { useEffect, useState } from 'react';
import { getUsers } from '../services/UserService';
import type{ User } from '../types';

interface PeopleDropdownProps {
  onSelect: (user: User) => void;
}

const PeopleDropdown: React.FC<PeopleDropdownProps> = ({ onSelect }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    getUsers()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        alert("Error loading users");
        setLoading(false);
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const user = users.find(u => u.id === parseInt(e.target.value));
    if (user) {
      setSelectedUser(user);
      onSelect(user);
    }
  };

  if (loading) return <div className="spinner-border text-primary" role="status"></div>;

  return (
    <div className="mb-3">
      <label className="form-label text-muted">Select a person</label>
      <select className="form-select" onChange={handleChange}>
        <option value="">Select a user...</option>
        {users.map(user => (
          <option key={user.id} value={user.id}>
            {user.name} ({user.email})
          </option>
        ))}
      </select>

      {selectedUser && (
        <div className="user-details-box">
          <strong>{selectedUser.name}</strong><br/>
          <span className="text-muted">Email:</span> {selectedUser.email}<br/>
          <span className="text-muted">Phone:</span> {selectedUser.phone}<br/>
          <span className="text-muted">Company:</span> {selectedUser.company.name}
        </div>
      )}
    </div>
  );
};

export default PeopleDropdown;