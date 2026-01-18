
import { useState } from 'react'


function App() {
  const [bgclr, setbgclr] = useState("grey");
  return (
    <>
      <h1 className="text-center p-6 rounded-lg justify-center text-xl "> Bg Color Changer</h1>
      <div className=" justify-center fixed space-x-4 bg-white p-4 rounded-lg shadow-lg bottom-4 left-1/2 transform -translate-x-1/2 flex">
        <button onClick={() => setbgclr("red")}>Red </button>
        <button
          onClick={() => setbgclr("blue")}>Blue</button>
        <button
          onClick={() => setbgclr("green")}>Green</button>
        <button
          onClick={() => setbgclr("yellow")}>Yellow</button>
        <button
          onClick={() => setbgclr("pink")}>Pink</button>
        <button
          onClick={() => setbgclr("purple")}>Purple</button>
        <button
          onClick={() => setbgclr("orange")}>Orange</button>
        <button
          onClick={() => setbgclr("cyan")}>Cyan</button>
      </div>

      <div className=" w-screen h-screen duration-800 " style={{ backgroundColor: bgclr }}>

      </div>
    </>
  )
}

export default App
