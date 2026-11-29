function Button({ text, onClick, className = "" }) {
  return (
    <button
      type="button"
      className={`btn-primary ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
