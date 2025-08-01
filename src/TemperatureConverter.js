import React, { useState } from "react";

function TemperatureConverter(){
    const [celsius,setCelsius]=useState('');
    const [fahrenheit,setfahrenheit]=useState('');
      const convertToFahrenheit=()=>{
        setfahrenheit((celsius*9/5+32).toFixed(2));
      };
      const convertToCelsius=()=> {
    setCelsius(((fahrenheit-32)*5/9).toFixed(2));
      };
      return(
        <div className="Temp">
            <h3>Celsius-Fahrenheit</h3>
            <div>
                <input type="number" placeholder="Enter Celsius" value={celsius} onChange={(e)=>setCelsius(e.target.value)}/>
                <button onClick={convertToFahrenheit}>Convert To Fahrenheit</button>
            </div>
            <div>
                <input 
                type="number"
                placeholder="enter Fahrenheit"
                value={fahrenheit}
                onChange={(e)=>setfahrenheit(e.target.value)}/>
                <button onClick={convertToCelsius}>Convert To Celsius</button>
            </div>
        </div>
      );
}
export default  TemperatureConverter;