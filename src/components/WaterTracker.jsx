import { useState, useEffect } from "react";

export default function WaterTracker(){

  const [glasses,setGlasses] = useState(
    Number(localStorage.getItem("water")) || 0
  );

  useEffect(()=>{
    localStorage.setItem("water",glasses);
  },[glasses]);

  useEffect(()=>{
    const interval = setInterval(()=>{

      if(Notification.permission==="granted"){
        new Notification("Drink Water 💧");
      }

    },3600000);

    return ()=>clearInterval(interval);
  },[]);

  const requestPermission = ()=>{
    Notification.requestPermission();
  }

  return(
    <div>

      <button onClick={requestPermission}>Enable Reminder</button>

      <div className="flex gap-2 mt-4">
        {[...Array(8)].map((_,i)=>(
          <div
            key={i}
            onClick={()=>setGlasses(i+1)}
            className={`w-6 h-10 rounded cursor-pointer
              ${i < glasses ? "bg-blue-400" : "bg-gray-300"}`}
          />
        ))}
      </div>

    </div>
  )
}