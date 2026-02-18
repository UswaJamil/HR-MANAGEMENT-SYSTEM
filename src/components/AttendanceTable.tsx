interface AttendanceRow {
  id: number;
  name: string;
  role: string;
  type: string;
  checkIn: string;
  status: "Present" | "Late" | "Absent";
}

const data: AttendanceRow[] = [
  {
    id: 1,
    name: "Jerome Williams",
    role: "Team Lead - Design",
    type: "Office",
    checkIn: "09:27 AM",
    status: "Present",
  },
  {
    id: 2,
    name: "Kylie Robertson",
    role: "Product Designer",
    type: "Office",
    checkIn: "10:15 AM",
    status: "Late",
  },
  {
    id: 3,
    name: "Cody Fisher",
    role: "Python Developer",
    type: "Remote",
    checkIn: "09:05 AM",
    status: "Present",
  },
  {
    id: 4,
    name: "Dianne Russell",
    role: "Data Analyst",
    type: "Office",
    checkIn: "--",
    status: "Absent",
  },
];

function AttendanceTable() {
  return (
    <div style={styles.card}>
      {/* Header */}
      <div style={styles.header}>
        <h3 style={styles.title}>Attendance Overview</h3>
        <button style={styles.viewAll}>View All</button>
      </div>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={{ ...styles.th, ...styles.employeeCol }}>
              Employee Name
            </th>
            <th style={styles.th}>Designation</th>
            <th style={styles.th}>Type</th>
            <th style={styles.th}>Check In Time</th>
            <th style={styles.th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr key={row.id} style={styles.row}>
              <td style={{ ...styles.td, ...styles.employeeCol }}>
                <div style={styles.employee}>
                  <div style={styles.avatar} />
                  <span>{row.name}</span>
                </div>
              </td>
              <td style={styles.td}>{row.role}</td>
              <td style={styles.td}>{row.type}</td>
              <td style={styles.td}>{row.checkIn}</td>
              <td style={styles.td}>
                <span
                  style={{
                    ...styles.status,
                    ...statusStyles[row.status],
                  }}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ===================== STYLES ===================== */

const styles = {
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    padding: "20px",
    border: "1px solid rgba(162, 161, 168, 0.2)",
    marginTop: "20px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  title: {
    fontSize: "20px",
    fontWeight: 600,
  },

  viewAll: {
    fontSize: "14px",
    padding: "9px 10px",
    borderRadius: "10px",
    border: "1px solid rgba(162, 161, 168, 0.2)",
    backgroundColor: "#ffffff",
    cursor: "pointer",
    width: "72px",
    height: "40px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
  },

  headerRow: {
    borderBottom: "1px solid rgba(162, 161, 168, 0.2)",
  },

  th: {
    textAlign: "left" as const,
    padding: "14px 12px",
    fontSize: "16px",
    fontWeight: 500,
    color: "#A2A1A8",
  },

  td: {
    padding: "16px 12px",
    fontSize: "16px",
    borderBottom: "1px solid rgba(162, 161, 168, 0.12)",
    verticalAlign: "middle" as const,
  },

  employeeCol: {
    width: "260px", // keeps alignment exactly like Figma
  },

  row: {},

  employee: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    backgroundColor: "#EDEBFF",
    flexShrink: 0,
  },

  status: {
    padding: "6px 14px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: 500,
    display: "inline-block",
    width: "66px",
    height: "24px",
  },
};

const statusStyles = {
  Present: {
    backgroundColor: "rgba(63, 194, 138, 0.1)",
    color: "rgba(63, 194, 138, 1)",
  },
  Late: {
    backgroundColor: "#FFF4E5",
    color: "#F59E0B",
  },
  Absent: {
    backgroundColor: "rgba(244, 91, 105, 0.1)",
    color: "rgba(229, 83, 83, 1)",
  },
};

export default AttendanceTable;
