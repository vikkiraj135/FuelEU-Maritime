import React from 'react'

export function BackendDocs() {
  return (
    <div className="panel">
      <h2 className="heading">Database Schema</h2>
      <table className="table-dark" style={{ marginBottom: 20 }}>
        <thead>
          <tr>
            <th>Table</th>
            <th>Key Columns</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>routes</td>
            <td>id, route_id, year, ghg_intensity, is_baseline</td>
            <td>basic data</td>
          </tr>
          <tr>
            <td>ship_compliance</td>
            <td>id, ship_id, year, cb_gco2eq</td>
            <td>computed CB records</td>
          </tr>
          <tr>
            <td>bank_entries</td>
            <td>id, ship_id, year, amount_gco2eq</td>
            <td>banked surplus</td>
          </tr>
          <tr>
            <td>pools</td>
            <td>id, year, created_at</td>
            <td>pool registry</td>
          </tr>
          <tr>
            <td>pool_members</td>
            <td>pool_id, ship_id, cb_before, cb_after</td>
            <td>allocations</td>
          </tr>
        </tbody>
      </table>

      <h3 className="heading">Core Formulas</h3>
      <ul className="muted">
        <li>Target Intensity (2025) = <strong>89.3368 gCO₂e/MJ</strong></li>
        <li>Energy in scope (MJ) ≈ fuelConsumption × <strong>41 000 MJ/t</strong></li>
        <li>Compliance Balance = (Target − Actual) × Energy in scope</li>
        <li>Positive CB → Surplus ; Negative → Deficit</li>
      </ul>
    </div>
  )
}
