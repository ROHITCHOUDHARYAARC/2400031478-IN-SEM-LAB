import React, { useState } from "react";

export default function EmployeeTable() {
  const data = [
    { name: "Amit", department: "HR", salary: 40000 },
    { name: "Riya", department: "IT", salary: 60000 },
    { name: "Karan", department: "Sales", salary: 50000 },
  ];

  const [rows, setRows] = useState(data);
  const [asc, setAsc] = useState(true);

  const sortBy = (key) => {
    const sorted = [...rows].sort((a, b) =>
      asc ? (a[key] > b[key] ? 1 : -1) : (a[key] < b[key] ? 1 : -1)
    );
    setRows(sorted);
    setAsc(!asc);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h3>Employee Table</h3>
      <table style={{ margin: "auto", borderCollapse: "collapse", width: "60%" }}>
        <thead>
          <tr>
            {["name", "department", "salary"].map((col) => (
              <th
                key={col}
                onClick={() => sortBy(col)}
                style={{ border: "1px solid #888", padding: "8px", cursor: "pointer", background: "#e3f2fd" }}
              >
                {col.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ background: i % 2 ? "#f9f9f9" : "#fff" }}>
              <td style={{ border: "1px solid #888", padding: "8px" }}>{r.name}</td>
              <td style={{ border: "1px solid #888", padding: "8px" }}>{r.department}</td>
              <td style={{ border: "1px solid #888", padding: "8px" }}>{r.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
