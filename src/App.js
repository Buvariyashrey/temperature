import './App.css';
import React, { useState } from 'react';
import TemperatureConverter from './TemperatureConverter';
import TimeConverter from './TimeConverter';
import DropDownMenu from './DropdownMenu';


function App() {
  const [selectedTool,setSelectedTool]=useState('');
  return (
    <div className="App">
     <div className='container'>
          <h2>Converter APP</h2>
          <DropDownMenu setSelectedTool={setSelectedTool}/>
              {selectedTool==='time'&&<TimeConverter/>}
              {selectedTool==='temperature'&&<TemperatureConverter/>}
      </div>
    </div>
  );
}

export default App;
