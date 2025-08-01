import React from "react";

function  DropDownMenu({setSelectedTool}){
    const handleChange =(e)=>{
        setSelectedTool(e.target.value);
    };
    return(
        <select onChange={handleChange} defaultValue="">
            <option value=""disabled>select The Converter</option>
              <option value="time">Time Converter(Hours-Minutes)</option>
              <option value="temperature">Celsius-Fahrenheit</option>  
        </select>
    );
}  
export default DropDownMenu;    