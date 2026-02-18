interface KpiCardProps {
  icon: string;
  title: string;
  value: number;
  percentage: string;
  isPositive: boolean;
  updateText: string;
  arrowIcon: string;
}

function KpiCard({
  icon,
  title,
  value,
  percentage,
  isPositive,
  updateText,
  arrowIcon,
}: KpiCardProps) {
  return (
    <div style={styles.card}>
      {/* Row 1: Icon + Title */}
      <div style={styles.rowTop}>
        <div style={styles.iconBox}>
          <img src={icon} alt={title} style={styles.icon} />
        </div>
        <span style={styles.title}>{title}</span>
      </div>

      {/* Row 2: Value + Percentage */}
      <div style={styles.rowValue}>
        <span style={styles.value}>{value}</span>

        <span
          style={{
            ...styles.badge,
            backgroundColor: isPositive ? "#E9F8F0" : "#FDECEC",
            color: isPositive ? "#1FA971" : "#E55353",
          }}
        >
          <img src={arrowIcon} alt="trend" style={styles.arrow} />
          {percentage}
        </span>
      </div>

      {/* Divider */}
      <div style={styles.divider} />

      {/* Footer */}
      <p style={styles.update}>{updateText}</p>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    padding: "16px",
    border: "1px solid rgba(162, 161, 168, 0.2)",
    width:313,
    height:152,


  },

  /* Row 1 */
  rowTop: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "19px",
  },

  iconBox: {
    width: "40px",
    height: "40px",
    borderRadius: "5px",
    backgroundColor: "rgba(113, 82, 243, 0.05)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    width: "40px",
    height: "40px",
  },

  title: {
    fontSize: "14px",
    color: "rgba(22, 21, 28, 1)",
  },

  /* Row 2 */
  rowValue: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },

  value: {
    fontSize: "30px",
    fontWeight: 600,
  },

  badge: {
    width: "54px",
    height: 26,
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "11px",
    padding: "5px 8px",
    borderRadius: "5px",
    fontWeight: 500,
  },

  arrow: {
    width: "18px",
    height: "18px",
  },

  /* Divider */
  divider: {
    height: "1px",
    backgroundColor: "rgba(162, 161, 168, 0.2)",
    margin: "0 -17px 10px -17px",
  },

  update: {
    fontSize: "12px",
    color: "rgba(162, 161, 168, 1)",
  },
};

export default KpiCard;
