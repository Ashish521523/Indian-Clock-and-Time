import React, { useEffect, useState } from "react";

function IndiaClock() {
  let [time, setTime] = useState(new Date());

  useEffect(() => {
    let intervalId = setInterval(() => {
      setTime(new Date());
    },1000);
 
     return ()=>{
      clearInterval(intervalId)
     }
  }, []);
  return (
    <div>
      <p>
        This is current Time: {time.toLocaleDateString()} - {" "}
        {time.toLocaleTimeString()}
      </p>
    </div>
  );
}

export default IndiaClock;
