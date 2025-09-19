import React, { useState } from 'react'

function ColorPicker(){
    const [color,setColor]=useState("")

    function hanldeColor(e){
        setColor(e.target.value)
    }

    return (
        <>
            <h2>Color Picker</h2>
            <input type="text" name="" id="" value={color} onChange={hanldeColor}/>
            <div className='color-box' style={{backgroundColor:color}}>{color}</div>
        </>
    )
}

export default ColorPicker