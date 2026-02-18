import Button from "./Button";
import successIcon from "../assets/success.png";

function SuccessModal() {
  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <img
          src={successIcon}
          alt="Success"
          style={styles.icon}
        />

        <h3 style={styles.heading}>
          Password Update <br /> Successfully
        </h3>

        <p style={styles.text}>
          Your password has been updated successfully
        </p>

        <Button text="Back to Login" />
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    width: "436px",
    height: "415px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "30px",
    textAlign: "center" as const,
  },
  icon: {
    width: "100px",
    height: "100px",
    marginBottom: "30px",
    marginTop: "10px",
  },
  heading: {
    fontSize: "30px",
    lineHeight: "40px",
    marginBottom: "5px",
   
  },
  text: {
    fontSize: "16px",
    color: "#A2A1A8",
    marginBottom: "40px",
     lineHeight: "24px",
  },
};

export default SuccessModal;
