import React from "react"

export default function App() {
    let [isImportant, setIsImportant] = React.useState("yes")
    
   //new value of state
   function handleClick() {
    setIsImportant("Hack yes")
   }
   
    return (
        <main>
            <h1 className="title">is state important to know</h1>
            <button onClick={handleClick} className="value">{isImportant}</button>
        </main>
    )
}