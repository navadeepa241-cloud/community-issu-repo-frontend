import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchIssues, fetchUsers } from '../services/api';
import IssueForm from '../components/IssueForm';
import IssueList from '../components/IssueList';
import UsersList from '../components/UsersList';

const Dashboard = () => {
  const [issues, setIssues] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState('issues');
  const navigate = useNavigate();

  const loadIssues = async () => {
    try {
      setLoading(true);
      const { data } = await fetchIssues();
      setIssues(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      setLoading(true);
      const { data } = await fetchUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
      return;
    }
    loadIssues();
    loadUsers();
  }, [navigate]);

  return (
    <div className="dashboard">
      <div className="dashboard-content" style={{ paddingTop: '20px' }}>
        <div className="dashboard-header">
          <div className="tabs">
            <button
              className={`btn-tab ${activeTab === 'issues' ? 'active' : ''}`}
              onClick={() => setActiveTab('issues')}
            >
              Issues
            </button>
            <button
              className={`btn-tab ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              Users
            </button>
          </div>
          {activeTab === 'issues' && (
            <button
              className="btn-primary"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? 'Close Form' : 'Report Issue'}
            </button>
          )}
        </div>

        {activeTab === 'issues' && showForm && (
          <IssueForm
            onIssueAdded={() => {
              loadIssues();
              setShowForm(false);
            }}
          />
        )}

        {loading ? (
          <p className="loading">Loading...</p>
        ) : activeTab === 'issues' ? (
          <IssueList issues={issues} onUpdate={loadIssues} />
        ) : (
          <UsersList users={users} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
