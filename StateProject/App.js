// console.log("Hello")

import ReactDOM from "react-dom/client"
import {quotes} from "./utils/quote"
import { useState } from "react"

const App = () =>{

    const [quote, setQuote]= useState(0)

    // const nextQuote= quote[index];

    const next =() =>{
        setQuote((quote+1)%quotes.length);
        console.log(quote)
    }
    console.log(quote)

    return(
       <div className="container">
        <h1 className="heading">Get Inspired App</h1>
        <h3>Your inspirational quote is:</h3>
        <p className="quotes">{quotes[quote]}</p>
        <button className="btn-qoute" onClick={next}>
            inspire me again!
        </button>
    </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(<App/>)