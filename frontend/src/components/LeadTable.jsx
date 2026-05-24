import React from 'react'
import '../styles/Tables.css'

const LeadTable = ({ leads, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Contact</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Industry</th>
            <th>Est. Value</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.length > 0 ? (
            leads.map(lead => (
              <tr key={lead._id}>
                <td>{lead.companyName}</td>
                <td>{lead.contactName}</td>
                <td>{lead.email}</td>
                <td>{lead.phone}</td>
                <td>{lead.industry}</td>
                <td>${lead.estimatedValue.toLocaleString()}</td>
                <td><span className={`status ${lead.status.toLowerCase()}`}>{lead.status}</span></td>
                <td><span className={`priority ${lead.priority.toLowerCase()}`}>{lead.priority}</span></td>
                <td>
                  <button onClick={() => onEdit(lead)} className="btn-edit">Edit</button>
                  <button onClick={() => onDelete(lead._id)} className="btn-delete">Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" className="no-data">No leads found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default LeadTable
