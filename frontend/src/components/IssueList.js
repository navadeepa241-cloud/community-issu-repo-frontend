import React from 'react';

const statusColors = {
  Pending: 'badge-pending',
  'In Progress': 'badge-progress',
  Resolved: 'badge-resolved',
};

const IssueList = ({ issues }) => {
  if (issues.length === 0) {
    return <p className="no-issues">No issues reported yet.</p>;
  }

  return (
    <div className="issue-list">
      {issues.map((issue) => (
        <div className="issue-card" key={issue._id}>
          <div className="issue-header">
            <h4>{issue.title}</h4>
            <span className={`badge ${statusColors[issue.status]}`}>
              {issue.status}
            </span>
          </div>
          <p className="issue-desc">{issue.description}</p>
          <p className="issue-location">
            <strong>Location:</strong> {issue.location}
          </p>

          {issue.image && (
            <img
              src={`http://localhost:5000${issue.image}`}
              alt={issue.title}
              className="issue-image"
            />
          )}
          <p className="issue-meta">
            Reported by: {issue.createdBy?.name || 'Unknown'} on{' '}
            {new Date(issue.createdAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default IssueList;
