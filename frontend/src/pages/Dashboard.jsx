import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { leadAPI, salesAPI, communicationAPI, performanceAPI } from '../services/api'
import '../styles/Dashboard.css'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalLeads: 0,
    leadsThisMonth: 0,
    totalSales: 0,
    totalSalesValue: 0,
    communications: 0,
  })
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [leadsRes, salesRes, commsRes] = await Promise.all([
        leadAPI.getLeads(),
        salesAPI.getSales(),
        communicationAPI.getCommunications(),
      ])

      const leads = leadsRes.data
      const sales = salesRes.data
      const communications = commsRes.data

      const now = new Date()
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
      const leadsThisMonth = leads.filter(l => new Date(l.createdAt) >= monthStart).length

      setStats({
        totalLeads: leads.length,
        leadsThisMonth,
        totalSales: sales.length,
        totalSalesValue: sales.reduce((sum, s) => sum + s.amount, 0),
        communications: communications.length,
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      {loading ? (
        <div className="loading">Loading dashboard...</div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Leads</h3>
              <p className="stat-value">{stats.totalLeads}</p>
            </div>

            <div className="stat-card">
              <h3>Leads This Month</h3>
              <p className="stat-value">{stats.leadsThisMonth}</p>
            </div>

            <div className="stat-card">
              <h3>Total Sales</h3>
              <p className="stat-value">{stats.totalSales}</p>
            </div>

            <div className="stat-card">
              <h3>Total Sales Value</h3>
              <p className="stat-value">${stats.totalSalesValue.toLocaleString()}</p>
            </div>

            <div className="stat-card">
              <h3>Communications Logged</h3>
              <p className="stat-value">{stats.communications}</p>
            </div>
          </div>

          <div className="quick-actions">
            <h2>Quick Actions</h2>
            <button className="btn-action" onClick={() => navigate('/leads?new=1')}>Add New Lead</button>
            <button className="btn-action" onClick={() => navigate('/leads?logComm=1')}>Log Communication</button>
            <button className="btn-action" onClick={() => navigate('/sales?new=1')}>Record Sale</button>
            <button className="btn-action" onClick={() => navigate('/performance')}>View Performance</button>
          </div>
        </>
      )}
    </div>
  )
}

export default Dashboard
