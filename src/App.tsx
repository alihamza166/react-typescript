import React from "react";
import Greeting from "./Greeting";
import Counter from "./Counter";

const App: React.FC = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React + TypeScript Example</h1>
      <Greeting name="John" />
      <Counter />
    </div>
  );
};

export default App;
