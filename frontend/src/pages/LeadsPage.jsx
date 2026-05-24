import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { leadAPI } from '../services/api'
import LeadForm from '../components/LeadForm'
import LeadTable from '../components/LeadTable'
import '../styles/Leads.css'

const LeadsPage = () => {
  const [leads, setLeads] = useState([])
  const [filteredLeads, setFilteredLeads] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [selectedLead, setSelectedLead] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchLeads()
  }, [])

  // Open add form if URL contains ?new=1 or ?logComm=1
  const location = useLocation()
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('new') === '1') {
      setSelectedLead(null)
      setShowForm(true)
    }
    if (params.get('logComm') === '1') {
      // For now, navigate to leads and open form — UI for logging communication
      setSelectedLead(null)
      setShowForm(true)
    }
  }, [location.search])

  useEffect(() => {
    filterLeads()
  }, [leads, searchTerm, statusFilter])

  const fetchLeads = async () => {
    try {
      setLoading(true)
      const response = await leadAPI.getLeads()
      setLeads(response.data)
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterLeads = () => {
    let filtered = leads

    if (searchTerm) {
      filtered = filtered.filter(lead =>
        lead.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter) {
      filtered = filtered.filter(lead => lead.status === statusFilter)
    }

    setFilteredLeads(filtered)
  }

  const handleAddLead = async (formData) => {
    try {
      await leadAPI.createLead(formData)
      fetchLeads()
      setShowForm(false)
    } catch (error) {
      console.error('Error adding lead:', error)
    }
  }

  const handleUpdateLead = async (id, formData) => {
    try {
      await leadAPI.updateLead(id, formData)
      fetchLeads()
      setSelectedLead(null)
      setShowForm(false)
    } catch (error) {
      console.error('Error updating lead:', error)
    }
  }

  const handleDeleteLead = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadAPI.deleteLead(id)
        fetchLeads()
      } catch (error) {
        console.error('Error deleting lead:', error)
      }
    }
  }

  return (
    <div className="leads-page">
      <h1>Lead Pipeline Management</h1>
      
      <div className="controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by company, contact, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="status-filter"
        >
          <option value="">All Status</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Proposal Sent">Proposal Sent</option>
          <option value="Negotiation">Negotiation</option>
          <option value="Closed Won">Closed Won</option>
          <option value="Closed Lost">Closed Lost</option>
        </select>

        <button
          className="btn-primary"
          onClick={() => {
            setSelectedLead(null)
            setShowForm(!showForm)
          }}
        >
          {showForm ? 'Cancel' : 'Add New Lead'}
        </button>
      </div>

      {showForm && (
        <LeadForm
          lead={selectedLead}
          onSubmit={selectedLead ? (data) => handleUpdateLead(selectedLead._id, data) : handleAddLead}
        />
      )}

      {loading ? (
        <div className="loading">Loading leads...</div>
      ) : (
        <LeadTable
          leads={filteredLeads}
          onEdit={(lead) => {
            setSelectedLead(lead)
            setShowForm(true)
          }}
          onDelete={handleDeleteLead}
        />
      )}
    </div>
  )
}

export default LeadsPage
