// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


// import React from "react";

// function App() {
//   return (
//     <div style={{ textAlign: "center", padding: "20px" }}>
//       <h1>Welcome to My React Website</h1>
//       <p>This is a simple webpage built with React and Vite.</p>
//       <a href="/about" style={{ textDecoration: "none", color: "blue" }}>Go to About Page</a>
//     </div>
//   );
// }

// export default App;

import React from "react";

function App() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Welcome to My React Website</h1>
      <p>This is a simple webpage built with React and Vite.</p>
      <a href="/about" style={{ textDecoration: "none", color: "blue" }}>Go to About Page</a>
      <a href="/Landing_page" style={{ textDecoration: "none", color: "blue" }}>Go to landing Page</a>
      <a href="/DietSelector" style={{ textDecoration: "none", color: "blue" }}>Go to DietSelector Page</a>
    </div>
  );
}

export default App;