// Props:
// text -> label displayed inside the button
// onClick -> function executed when the button is clicked
function Button({ text, onClick }) {
  return (
    // Button triggers the provided onClick handler when pressed
    <button onClick={onClick}>
      {/* Render the button label dynamically */}
      {text}
    </button>
  );
}

// Export Button so it can be used in other components
export default Button;
