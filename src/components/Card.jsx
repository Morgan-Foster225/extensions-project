// Import the Switch component from the react-switch library
import Switch from "react-switch";

// Card component receives:
// data -> object containing card info (id, name, description, isActive)
// onToggle -> function to toggle active state
// onRemove -> function to remove the card
function Card({ data, onToggle, onRemove }) {
  return (
    // Main card container
    <div className="card">
      <div className="groupOne">
        {/*
          TOP CONTENT
          (image + text stacked)*/}
        {/* Card image / logo */}
        <img className="card-logo" src={data.logo} alt={data.name} />
        <div>
          {/* Card title */}
          <h3 className="card-title">{data.name}</h3>

          {/* Card description */}
          <p className="card-desc">{data.description}</p>
        </div>
      </div>

      <div className="groupTwo">

           {/*ACTION BUTTON*/}

        {/* Removes card when clicked */}
        <button className="btn btn-remove" onClick={() => onRemove(data.id)}>
          Remove
        </button>
        
        {/*TOGGLE SWITCH SECTION */}
        <Switch
          // current ON/OFF state from data
          checked={data.isActive}
          // function runs when toggled
          onChange={() => onToggle(data.id)}
          // color when switch is ON
          onColor="#ef4444"
          // color when switch is OFF
          offColor="#374151"
          // remove default icons inside switch
          uncheckedIcon={false}
          checkedIcon={false}
          // switch size
          height={20}
          width={40}
        />
      </div>
    </div>
  );
}
// Export Card component for use in other files
export default Card;
