import { useState } from "react";
import "./App.css";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-5xl text-blue-500 bg-gradient-to-r from-purple-500 to-pink-500 p-4 ">
        Tailwind Working
      </h1>
      <p className="text-xl text-gray-700 mt-4">
        Count: {count}
      </p>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  )
}

export default App;