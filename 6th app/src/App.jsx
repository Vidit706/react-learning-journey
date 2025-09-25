import React, { useState, useEffect } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  // useEffect runs after every render (UI update)
  useEffect(() => {
    alert(`counter is ${count}`)
    document.title = `Count: ${count}`; 
    console.log("Page title updated!");
  }, [count]); // dependency array → runs only when count changes

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
};

export default App;
