import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import "../styles/input.css";

interface InputProps {
  label: string;
  type?: "text" | "password";
}

function Input({ label, type = "text" }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="input-wrapper">
      <input
        type={isPassword && showPassword ? "text" : type}
        placeholder=" "
        required
        className="input-field"
      />

      <label className="input-label">{label}</label>

      {isPassword && (
        <span
          className="eye-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FiEyeOff /> : <FiEye />}
        </span>
      )}
    </div>
  );
}

export default Input;
