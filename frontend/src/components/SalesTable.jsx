import React from 'react'
import '../styles/Tables.css'

const SalesTable = ({ sales, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Order Number</th>
            <th>Company</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Closed Date</th>
            <th>Expected Delivery</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sales.length > 0 ? (
            sales.map(sale => (
              <tr key={sale._id}>
                <td>{sale.orderNumber}</td>
                <td>{sale.leadId?.companyName}</td>
                <td>${sale.amount.toLocaleString()}</td>
                <td><span className={`status ${sale.status.toLowerCase()}`}>{sale.status}</span></td>
                <td>{new Date(sale.closedDate).toLocaleDateString()}</td>
                <td>{sale.expectedDelivery ? new Date(sale.expectedDelivery).toLocaleDateString() : '-'}</td>
                <td>
                  <button onClick={() => onEdit(sale)} className="btn-edit">Edit</button>
                  <button onClick={() => onDelete(sale._id)} className="btn-delete">Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="no-data">No sales found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default SalesTable
