function AttendanceOverview() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div style={styles.card}>
      {/* Header */}
      <div style={styles.header}>
        <h3 style={styles.title}>Attendance Overview</h3>
        <div style={styles.dropdown}>
          Today <span style={styles.arrow}>▾</span>
        </div>
      </div>

      {/* Chart Wrapper */}
      <div style={styles.chartWrapper}>
        {/* Y Axis */}
        <div style={styles.yAxis}>
          {["100%", "80%", "60%", "40%", "20%", "0"].map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        {/* Chart + X Axis */}
        <div>
          {/* Chart Area */}
          <div style={styles.chartArea}>
            {/* Grid Lines */}
            <div style={styles.grid}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={styles.gridLine} />
              ))}
            </div>

            {/* Bars */}
            <div style={styles.bars}>
              {days.map((day) => (
                <div key={day} style={styles.bar}>
                  <div style={{ ...styles.present, height: "60%" }} />
                  <div style={{ ...styles.late, height: "25%" }} />
                  <div style={{ ...styles.absent, height: "15%" }} />
                </div>
              ))}
            </div>
          </div>

          {/* X Axis */}
          <div style={styles.xAxis}>
            {days.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}



const styles = {
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    padding: "20px",
    border: "1px solid rgba(162, 161, 168, 0.2)",
    width: "646px",
    marginTop: "20px",
    height: "534px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },

  title: {
    fontSize: "20px",
    fontWeight: 600,
  },

  dropdown: {
    fontSize: "14px",
    padding: "9px 10px",
    borderRadius: "10px",
    border: "1px solid rgba(162, 161, 168, 0.2)",
    display: "flex",
    alignItems: "center",
    gap: "1px",
    height: "40px",
    cursor: "pointer",
  },

  arrow: {
    fontSize: "20px",
  },

  chartWrapper: {
    display: "flex",
  },

  /* Y Axis */
  yAxis: {
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    height: 413,
    marginRight: "20px",
    fontSize: "14px",
    color: "#16151C",
  },

  /* Chart Area */
  chartArea: {
    position: "relative" as const,
    height: 393,
    width: "554px",
  },

  grid: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    zIndex: 1, // 👈 grid BELOW bars
  },

  gridLine: {
    height: "1px",
    backgroundColor: "rgba(162, 161, 168, 0.25)",
    width: "100%",
  },

  bars: {
    position: "absolute" as const,
    bottom: 0,
    left: 0,
    right: 0,
    height: 393,
    display: "flex",
    justifyContent: "space-around",
    alignItems: "flex-end",
    zIndex: 2, // 👈 bars ABOVE grid
  },

  bar: {
    position: "relative" as const,
    width: "12px",
    height: 393,
  },

  present: {
    position: "absolute" as const,
    bottom: 0,
    width: "100%",
    backgroundColor: "#6C5CE7",
    borderRadius: "8px",
  },

  late: {
    position: "absolute" as const,
    bottom: "60%",
    width: "100%",
    backgroundColor: "#FDBA74",
    borderRadius: "8px",
  },

  absent: {
    position: "absolute" as const,
    bottom: "85%",
    width: "100%",
    backgroundColor: "#F87171",
    borderRadius: "8px",
  },

  /* X Axis */
  xAxis: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "20px",
    fontSize: "14px",
    color: "rgba(22, 21, 28, 1)",
  },
};

export default AttendanceOverview;
