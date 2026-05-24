import React from 'react'
import '../styles/Tables.css'

const PerformanceTable = ({ performance, teamMembers }) => {
  const getMemberName = (userId) => {
    const member = teamMembers.find(m => m._id === userId)
    return member ? member.name : 'Unknown'
  }

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Team Member</th>
            <th>Month</th>
            <th>Leads Generated</th>
            <th>Leads Contacted</th>
            <th>Leads Qualified</th>
            <th>Sales Closed</th>
            <th>Total Value</th>
            <th>Conv. Rate %</th>
            <th>Avg Deal Size</th>
          </tr>
        </thead>
        <tbody>
          {performance.length > 0 ? (
            performance.map(perf => (
              <tr key={perf._id}>
                <td>{getMemberName(perf.userId)}</td>
                <td>{new Date(perf.month).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</td>
                <td>{perf.leadsGenerated}</td>
                <td>{perf.leadsContacted}</td>
                <td>{perf.leadsQualified}</td>
                <td>{perf.salesClosed}</td>
                <td>${perf.totalSalesValue.toLocaleString()}</td>
                <td>{perf.conversionRate}%</td>
                <td>${perf.averageDealSize.toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" className="no-data">No performance data available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default PerformanceTable
