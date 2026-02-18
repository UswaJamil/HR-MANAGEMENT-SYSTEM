import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";
import backArrow from "../assets/back-arrow.png";

function ForgotPassword() {
  return (
    <AuthLayout>
     {/* Back button */}
      <div style={styles.back}>
        <img src={backArrow} alt="Back" style={styles.backIcon} />
        <span>Back</span>
      </div>

      <h2 style={styles.heading}>Forgot Password</h2>
      <p style={styles.subText}>
        Enter your registered email address. We’ll send you a code
        to reset your password.
      </p>

      <Input label="Email Address" />

      <Button text="Send OTP" />
    </AuthLayout>
  );
}

const styles = {
   back: {
    display: "flex",
    alignItems: "center",
    gap: "3px",
    marginBottom: "24px",
    fontSize: "16px",
    color: "#16151C",
    cursor: "pointer",
  },
  backIcon: {
    width: "24px",
    height: "24px",
  },

  heading: {
    marginBottom: "5px",
    fontSize: "30px",
    color:"#16151C",
  },
  subText: {
    marginBottom: "30px",
    fontSize: "16px",
    color: "#A2A1A8",
  },
};

export default ForgotPassword;
