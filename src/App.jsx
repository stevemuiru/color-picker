const {useState} = React

export const ColorPicker = () => {

  const [color, setColor] = useState('#ffffff')

  return (
    <div id="color-picker-container">
     <div id="color-input" onChange={e => setColor()}>
      
     </div>
    </div>
  )

}