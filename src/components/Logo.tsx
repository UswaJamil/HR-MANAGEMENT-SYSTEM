import logo from "../assets/logo.png";

function Logo() {
  return (
    <div style={styles.container}>
      <img src={logo} alt="HRMS Logo" style={styles.image} />
    </div>
  );
}

const styles = {
  container: {
    marginBottom: "40px",
  },
  image: {
    height: "73px",      // adjust if needed
    width: "180px",
  },
};

export default Logo;
