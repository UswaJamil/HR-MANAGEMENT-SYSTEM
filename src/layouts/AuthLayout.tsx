import dashboardPreview from "../assets/dashboard-preview.png";

interface AuthLayoutProps {
  children: React.ReactNode;
}

function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        {/* LEFT SIDE (Grey rounded rectangle + image inside) */}
        <div style={styles.leftContainer}>
          <div style={styles.leftBox}>
            <img
              src={dashboardPreview}
              alt="Dashboard Preview"
              style={styles.image}
            />
          </div>
        </div>

        {/* RIGHT SIDE (Login Card) */}
        <div style={styles.rightContainer}>
          <div style={styles.card}>{children}</div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    
    backgroundColor: "#ffffff",
   
    padding: "30px",
  },

  // This controls overall width + reduces the gap
  wrapper: {
    width: "100%",
    maxWidth: "1440px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "50px", // ✅ smaller gap like Figma
  },

  leftContainer: {
    flex: 1.2, // ✅ left takes a bit more space (like Figma)
    display: "flex",
    justifyContent: "center",
  },

  // Grey rounded rectangle background
  leftBox: {
    height: "964px",
    maxWidth: "815px",
    backgroundColor: "#7152F30D", // ✅ light grey background like Figma
    borderRadius: "30px",
    paddingTop: "93px",
    paddingBottom: "93px",
    paddingLeft: "130px",
   
  },

  image: {
    
    maxWidth: "685px",
    height: "778px",
  },

  rightContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },

  card: {
    width: "445px",
    height: "468px"
  
    
  },
};

export default AuthLayout;
