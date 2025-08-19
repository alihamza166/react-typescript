import React, { Component } from "react";

// Props type (empty in this example)
interface CounterProps {}

// State type
interface CounterState {
  count: number;
}

class Counter extends Component<CounterProps, CounterState> {
  // Initialize state with type safety
  state: CounterState = {
    count: 0,
  };

  // Increment method with explicit void return type
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
