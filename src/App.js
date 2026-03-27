import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 2); // Bug: incremented by 2 instead of 1
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Counter App</h1>
        <p className="counter-display">Count: {count}</p>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        {/* Bug: Missing semicolon */}
      </header>
    </div>
  );
}

export default App;