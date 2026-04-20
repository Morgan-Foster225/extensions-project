// A reusable Toggle component that receives two props:
// isOn -> current state (true/false)
// onChange -> function to call when button is clicked
function Toggle({ isOn, onChange }) {
  return (
    // Button triggers the onChange function when clicked
    <button onClick={onChange}>
      {/* Display text based on current state */}
      {isOn ? "ON" : "OFF"}
    </button>
  );
}

// Export the component so it can be used in other files
export default Toggle;