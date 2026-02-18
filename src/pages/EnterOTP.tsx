import AuthLayout from "../layouts/AuthLayout";
import Button from "../components/Button";
import backArrow from "../assets/back-arrow.png";

function EnterOTP() {
  return (
    <AuthLayout>
      {/* Back button */}
      <div style={styles.back}>
        <img src={backArrow} alt="Back" style={styles.backIcon} />
        <span>Back</span>
      </div>

      <h2 style={styles.heading}>Enter OTP</h2>
      <p style={styles.subText}>
        We have share a code of your registered email address
        <br />
        <strong>robertallen@example.com</strong>
      </p>

      {/* OTP INPUTS */}
      <div style={styles.otpContainer}>
        {Array.from({ length: 5 }).map((_, index) => (
          <input
            key={index}
            type="text"
            maxLength={1}
            style={styles.otpInput}
          />
        ))}
      </div>

      <Button text="Verify" />
    </AuthLayout>
  );
}

const styles = {
  back: {
    display: "flex",
    alignItems: "center",
    gap: "3px",
    marginBottom: "30px",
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
    marginBottom: "24px",
    fontSize: "16px",
    color: "#A2A1A8",
    lineHeight: "1.4",
  },
  otpContainer: {
    display: "flex",
    gap: "12px",
    marginBottom: "30px",
  },
  otpInput: {
    width: "60px",
    height: "60px",
    textAlign: "center" as const,
    fontSize: "24px",
    borderRadius: "10px",
    border: "1px solid #A2A1A8",
    outline: "none",
  },
};

export default EnterOTP;
