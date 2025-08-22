import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header" style={{ backgroundColor: '#282c34', color: 'white', padding: '20px' }}>
        <h1>Welcome to My React App</h1>
        <p>Compteur : {count}</p>
        <button onClick={() => setCount(count + 1)}>Incrémenter</button>
      </header>
    </div>
  );
}

export default App;
