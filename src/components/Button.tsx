interface ButtonProps {
  text: string;
}

function Button({ text }: ButtonProps) {
  return (
    <button style={styles.button}>
      {text}
    </button>
  );
}

const styles = {
  button: {
    width: "100%",
    padding: "16px",
    backgroundColor: "#7152F3",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Button;
