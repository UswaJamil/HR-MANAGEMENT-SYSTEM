import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";
import Logo from "../components/Logo";

function Login() {
  return (
    <AuthLayout>
      <Logo />

      <h2 style={styles.heading}>Welcome 👋</h2>
      <p style={styles.subText}>Please login here</p>

      <Input label="Email Address" />
<Input label="Password" type="password" />


      {/* Remember Me + Forgot Password */}
      <div style={styles.row}>
        <label style={styles.checkbox}>
          <input type="checkbox" />
          <span>Remember Me</span>
        </label>

        <span style={styles.forgot}>Forgot Password?</span>
      </div>

      <Button text="Login" />
    </AuthLayout>
  );
}

const styles = {
  heading: {
    marginBottom: "5px",
    fontSize: "30px",
  },
  subText: {
    marginBottom: "30px",
    color: "#A2A1A8",
    fontSize: "16px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    marginTop: "23px",
    fontSize: "16px",
  },
  checkbox: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    
  },
  forgot: {
    color: "#7152F3",
    cursor: "pointer",
    fontsize: "14px",
  },
};

export default Login;
