import React from 'react';

const UsersList = ({ users }) => {
  if (users.length === 0) {
    return <p className="no-issues">No users registered yet.</p>;
  }

  return (
    <div className="issue-list">
      {users.map((user) => (
        <div className="issue-card" key={user._id}>
          <div className="issue-header">
            <h4>{user.name}</h4>
            <span className={`badge ${user.isAdmin ? 'badge-resolved' : 'badge-pending'}`}>
              {user.isAdmin ? 'Admin' : 'User'}
            </span>
          </div>
          <p className="issue-location"><strong>Email:</strong> {user.email}</p>
          <p className="issue-meta">
            Registered on {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default UsersList;
