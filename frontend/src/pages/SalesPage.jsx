import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { salesAPI, leadAPI } from '../services/api'
import SalesTable from '../components/SalesTable'
import SalesForm from '../components/SalesForm'
import '../styles/Sales.css'

const SalesPage = () => {
  const [sales, setSales] = useState([])
  const [leads, setLeads] = useState([])
  const [filteredSales, setFilteredSales] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [selectedSale, setSelectedSale] = useState(null)
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchSalesAndLeads()
  }, [])

  // Open add sale form if URL contains ?new=1
  const location = useLocation()
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('new') === '1') {
      setSelectedSale(null)
      setShowForm(true)
    }
  }, [location.search])

  useEffect(() => {
    filterSales()
  }, [sales, statusFilter])

  const fetchSalesAndLeads = async () => {
    try {
      setLoading(true)
      const [salesRes, leadsRes] = await Promise.all([
        salesAPI.getSales(),
        leadAPI.getLeads(),
      ])
      setSales(salesRes.data || [])
      setLeads(leadsRes.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
      alert('Error loading data. Make sure MongoDB is running and the backend is connected.')
      setSales([])
      setLeads([])
    } finally {
      setLoading(false)
    }
  }

  const filterSales = () => {
    let filtered = sales

    if (statusFilter) {
      filtered = filtered.filter(sale => sale.status === statusFilter)
    }

    setFilteredSales(filtered)
  }

  const handleAddSale = async (formData) => {
    try {
      await salesAPI.createSale(formData)
      fetchSalesAndLeads()
      setShowForm(false)
    } catch (error) {
      console.error('Error adding sale:', error)
      alert('Error adding sale')
    }
  }

  const handleUpdateSale = async (id, formData) => {
    try {
      await salesAPI.updateSale(id, formData)
      fetchSalesAndLeads()
      setSelectedSale(null)
      setShowForm(false)
    } catch (error) {
      console.error('Error updating sale:', error)
    }
  }

  const handleDeleteSale = async (id) => {
    if (window.confirm('Are you sure you want to delete this sale?')) {
      try {
        await salesAPI.deleteSale(id)
        fetchSalesAndLeads()
      } catch (error) {
        console.error('Error deleting sale:', error)
      }
    }
  }

  return (
    <div className="sales-page">
      <h1>Sales Tracking</h1>

      <div className="controls">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="status-filter"
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Invoiced">Invoiced</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <button
          className="btn-primary"
          onClick={() => {
            setSelectedSale(null)
            setShowForm(!showForm)
          }}
        >
          {showForm ? 'Cancel' : 'Add New Sale'}
        </button>
      </div>

      {showForm && (
        <>
          {leads.length === 0 && !selectedSale && (
            <div className="alert-warning">
              <p>⚠️ No leads available. Please create some leads before adding sales.</p>
            </div>
          )}
          <SalesForm
            sale={selectedSale}
            leads={leads}
            onSubmit={selectedSale ? (data) => handleUpdateSale(selectedSale._id, data) : handleAddSale}
          />
        </>
      )}

      {loading ? (
        <div className="loading">Loading sales...</div>
      ) : (
        <SalesTable
          sales={filteredSales}
          onEdit={(sale) => {
            setSelectedSale(sale)
            setShowForm(true)
          }}
          onDelete={handleDeleteSale}
        />
      )}
    </div>
  )
}

export default SalesPage
