import React from "react";

// Interface for props
interface GreetingProps {
  name: string; // Name is a required string
}

// Functional component with typed props
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
