function Button({ text, icon = null, onClick, className = "", type = "button" }) {
  return (
    <button
      type={type}
      className={`btn-primary ${className}`}
      onClick={onClick}
    >
      {icon && <span className="btn-icon">{icon}</span>}
      <span>{text}</span>
    </button>
  );
}

export default Button;