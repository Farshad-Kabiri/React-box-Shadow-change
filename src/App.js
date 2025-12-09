import React, { useState } from "react";

function App() {
  const [hori, setHori] = useState(10)
  const [veri, setVeri] = useState(12)
  const [blur, setBlur] = useState(22)
  const [spread, setSpread] = useState(75)
  const [color, setColor] = useState('black')





  return (
    <div className="app">
      <div className="control">
        <div className="form-group">
          <label htmlFor="">طول افقی</label>
            <input type="range"  min="-200" max="200" value={hori} onChange={(e)=> setHori(e.target.value)} />
        </div>
        <div className="form-group">
          <label htmlFor="">طول عمودی</label> 
            <input type="range"  min="0" max="100"  value={veri} onChange={(e)=> setVeri(e.target.value)}/>
        </div>
        <div className="form-group">
          <label htmlFor="">تاری</label>
           <input type="range"  min="0" max="100"  value={blur} onChange={(e)=> setBlur(e.target.value)}/>
        </div>
        <div className="form-group">
          <label htmlFor="">گشترش رنگ</label>
                 <input type="range" id="test5" min="-100" max="50"  value={spread} onChange={(e)=> setSpread(e.target.value)}/>
        </div>
        <div className="form-group">
          <label htmlFor="">رنگ</label>
            <input type="color"  value={color} onChange={(e)=> setColor(e.target.value)}/>
        </div>
      </div>
      <div className="outpot">
        <div className="box" style={{boxShadow: `${hori}px ${veri}px ${blur}px ${spread}px ${color}`}}>
          <p>box-shodow: {hori}px {veri}px {blur}px {spread}px {color}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
