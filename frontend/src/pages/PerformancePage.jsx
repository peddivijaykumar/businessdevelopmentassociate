import React, { useState, useEffect } from 'react'
import { performanceAPI, teamAPI } from '../services/api'
import PerformanceChart from '../components/PerformanceChart'
import PerformanceTable from '../components/PerformanceTable'
import '../styles/Performance.css'

const PerformancePage = () => {
  const [performance, setPerformance] = useState([])
  const [teamMembers, setTeamMembers] = useState([])
  const [selectedUser, setSelectedUser] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchData()
  }, [selectedUser])

  const fetchData = async () => {
    try {
      setLoading(true)
      const params = selectedUser ? { userId: selectedUser } : {}
      const perf = await performanceAPI.getMetrics(params)
      const team = await teamAPI.getTeamMembers()
      
      setPerformance(perf.data)
      setTeamMembers(team.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="performance-page">
      <h1>Team Performance Metrics</h1>

      <div className="controls">
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
          className="user-filter"
        >
          <option value="">All Team Members</option>
          {teamMembers.map(member => (
            <option key={member._id} value={member._id}>
              {member.name}
            </option>
          ))}
        </select>

        <button className="btn-secondary" onClick={fetchData}>
          Refresh Data
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading performance data...</div>
      ) : (
        <>
          {performance.length > 0 && <PerformanceChart data={performance} />}
          <PerformanceTable performance={performance} teamMembers={teamMembers} />
        </>
      )}
    </div>
  )
}

export default PerformancePage
