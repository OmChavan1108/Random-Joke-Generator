import { useState , useEffect} from "react"
import './joke.css'


let Url= "https://official-joke-api.appspot.com/random_joke"

export default function Joke(){
 const[newjoke,setNewjoke]=useState({})

 const refresh=async ()=>{
    let respone=await fetch (Url)
    let joke=await respone.json()
    setNewjoke({setup:joke.setup , punchline:joke.punchline})
 }

 useEffect( () =>{async function firstjoke(){
    let respone=await fetch (Url)
    let joke=await respone.json()
    setNewjoke({setup:joke.setup , punchline:joke.punchline})
 } 
 firstjoke();},
[]
)

    return(
         <div className="joke-container">
      <h1 className="title">😂 Random Joke Generator</h1>
      <div className="joke-card">
        <h2 className="setup">{newjoke.setup}</h2>
        <h2 className="punchline">{newjoke.punchline}</h2>
        <button className="refresh-btn" onClick={refresh}>
          New Joke
        </button>
      </div>
    </div>
    )
}