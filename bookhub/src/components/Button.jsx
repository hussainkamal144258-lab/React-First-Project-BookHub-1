
function Button({ text, onClick }) {
  return (
    <button
      type="button"
      className="btn"
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
