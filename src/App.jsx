import { useState } from "react";


export default function ColorPicker(){

  const [color, setColor] = useState('#ffffff');

  return (

    <div id="color-picker-container"  style={{ backgroundColor: color,  minHeight: "100vh", width: "100vw", }}>
      
      <input 
        type="color" 
        id="color-input" 
        value={color} 
        onChange={(e) => setColor(e.target.value)} 
      />
    </div>
  );
};
