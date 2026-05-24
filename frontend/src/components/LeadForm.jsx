import React, { useState } from 'react'
import '../styles/Forms.css'

const LeadForm = ({ lead, onSubmit }) => {
  const [formData, setFormData] = useState(
    lead || {
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      industry: 'Other',
      estimatedValue: '',
      source: 'Direct Contact',
      priority: 'Medium',
      description: '',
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
      <h2>{lead ? 'Edit Lead' : 'Add New Lead'}</h2>

      <div className="form-group">
        <label>Company Name *</label>
        <input
          type="text"
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Contact Name *</label>
          <input
            type="text"
            name="contactName"
            value={formData.contactName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Phone *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Industry *</label>
          <select
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            required
          >
            <option value="Automotive">Automotive</option>
            <option value="Electronics">Electronics</option>
            <option value="Machinery">Machinery</option>
            <option value="Metal Fabrication">Metal Fabrication</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Estimated Value *</label>
          <input
            type="number"
            name="estimatedValue"
            value={formData.estimatedValue}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Source *</label>
          <select
            name="source"
            value={formData.source}
            onChange={handleChange}
            required
          >
            <option value="Direct Contact">Direct Contact</option>
            <option value="Referral">Referral</option>
            <option value="Website">Website</option>
            <option value="Trade Show">Trade Show</option>
            <option value="Cold Call">Cold Call</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />
      </div>

      <button type="submit" className="btn-primary">
        {lead ? 'Update Lead' : 'Add Lead'}
      </button>
    </form>
  )
}

export default LeadForm
