import React, { useState } from "react";

function TimeConverter(){
    const [hours,setHours]=useState('');
    const[minutes,setMinutes]=useState('');

    const convertToMinutes=()=>{
            setMinutes(hours*60);
    };
    const convertToHours =()=>  {
        setHours((minutes/60).toFixed(2));    
    };
    return(
        <div className="time">
            <h3>Time Converter</h3>
        <div>
            <input
                type="number"
                placeholder="Enter Hours"
                value={hours}
                onChange={(e)=>setHours(e.target.value)}
         /> 
         <button onClick={convertToMinutes}>Convert To Minutes</button> 
         </div>
         <div>
            <input
            type="number"
            placeholder="Enter Minutes"
            value={minutes}
            onChange={(e)=>setMinutes(e.target.value)}
            />
            <button onClick={convertToHours}>
                Convert To Hours
            </button>
         </div>
 </div>
    );
}
export default TimeConverter;
