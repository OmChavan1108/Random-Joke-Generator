import { useState } from "react";
import { useEffect } from "react";

export default function Counter(){
    const[countx,setCountx]=useState(0)
    const[county,setCounty]=useState(0)

    const incCountx=()=>{
        setCountx((inc)=>inc+1)
    }

      const incCounty=()=>{
        setCounty((inc)=>inc+1)
    }

    useEffect(function msg(){
        console.log("count increase")
    },[countx])

    return(
        <div>
            <p>count x={countx}</p>
            <button onClick={incCountx}>Countx</button>

            <p>count y={county}</p>
            <button onClick={incCounty}>County</button>
        </div>
    )
}