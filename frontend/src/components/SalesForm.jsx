import React, { useState } from 'react'
import '../styles/Forms.css'

const SalesForm = ({ sale, leads, onSubmit }) => {
  const [formData, setFormData] = useState(
    sale || {
      leadId: '',
      orderNumber: '',
      amount: '',
      status: 'Pending',
      closedDate: new Date().toISOString().split('T')[0],
      expectedDelivery: '',
      notes: '',
      products: [],
    }
  )

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>{sale ? 'Edit Sale' : 'Add New Sale'}</h2>

      <div className="form-group">
        <label>Lead *</label>
        <select
          name="leadId"
          value={formData.leadId}
          onChange={handleChange}
          required
        >
          <option value="">Select a Lead</option>
          {leads.map(lead => (
            <option key={lead._id} value={lead._id}>
              {lead.companyName} - {lead.contactName}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Order Number *</label>
          <input
            type="text"
            name="orderNumber"
            value={formData.orderNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Amount *</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Invoiced">Invoiced</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <div className="form-group">
          <label>Closed Date</label>
          <input
            type="date"
            name="closedDate"
            value={formData.closedDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <label>Expected Delivery</label>
        <input
          type="date"
          name="expectedDelivery"
          value={formData.expectedDelivery}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="4"
        />
      </div>

      <button type="submit" className="btn-primary">
        {sale ? 'Update Sale' : 'Add Sale'}
      </button>
    </form>
  )
}

export default SalesForm
