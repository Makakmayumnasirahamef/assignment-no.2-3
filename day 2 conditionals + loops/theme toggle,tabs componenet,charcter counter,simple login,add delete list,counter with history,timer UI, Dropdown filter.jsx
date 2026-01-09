//1 theme toggle 
class ThemeToggle extends React.Component {
  state = { theme: "light" };

  toggleTheme = () => {
    this.setState({
      theme: this.state.theme === "light" ? "dark" : "light"
    });
  };

  render() {
    const style = {
      background: this.state.theme === "light" ? "#fff" : "#333",
      color: this.state.theme === "light" ? "#000" : "#fff",
      padding: "20px"
    };

    return (
      <div style={style}>
        <button onClick={this.toggleTheme}>Toggle Theme</button>
      </div>
    );
  }
}








//2 tabs component
class Tabs extends React.Component {
  state = { activeTab: "Home" };

  renderContent() {
    return <h3>{this.state.activeTab} Content</h3>;
  }

  render() {
    return (
      <div>
        {["Home", "About", "Contact"].map(tab => (
          <button key={tab} onClick={() => this.setState({ activeTab: tab })}>
            {tab}
          </button>
        ))}
        {this.renderContent()}
      </div>
    );
  }
}








//3 character counter
import React from "react";

class CharacterCounter extends React.Component {
  state = { text: "" };

  render() {
    const count = this.state.text.length;
    return (
      <div>
        <input
          value={this.state.text}
          onChange={e => this.setState({ text: e.target.value })}
        />
        <p>Characters: {count}</p>
        <p>Remaining: {100 - count}</p>
        {count > 100 && <p style={{ color: "red" }}>Limit exceeded!</p>}
      </div>
    );
  }
}








//4 simple login
class Login extends React.Component {
  state = { email: "", password: "", message: "" };

  handleLogin = () => {
    if (!this.state.email || this.state.password.length < 6) {
      this.setState({ message: "Error: Invalid credentials" });
    } else {
      this.setState({ message: "Success" });
    }
  };

  render() {
    return (
      <div>
        <input placeholder="Email" onChange={e => this.setState({ email: e.target.value })} />
        <input
          type="password"
          placeholder="Password"
          onChange={e => this.setState({ password: e.target.value })}
        />
        <button onClick={this.handleLogin}>Login</button>
        <p>{this.state.message}</p>
      </div>
    );
  }
}








//5 add delete list
class Todo extends React.Component {
  state = { items: [], input: "" };

  addItem = () => {
    if (this.state.input)
      this.setState({
        items: [...this.state.items, this.state.input],
        input: ""
      });
  };

  deleteItem = index => {
    this.setState({
      items: this.state.items.filter((_, i) => i !== index)
    });
  };

  render() {
    return (
      <div>
        <input value={this.state.input} onChange={e => this.setState({ input: e.target.value })} />
        <button onClick={this.addItem}>Add</button>

        {this.state.items.length === 0 && <p>No items</p>}

        <ul>
          {this.state.items.map((item, i) => (
            <li key={i}>
              {item} <button onClick={() => this.deleteItem(i)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}







//6 counter with history
class CounterHistory extends React.Component {
  state = { count: 0, history: [] };

  updateCount = val => {
    this.setState(prev => ({
      count: prev.count + val,
      history: [...prev.history, prev.count + val].slice(-5)
    }));
  };

  render() {
    return (
      <div>
        <h2>{this.state.count}</h2>
        <button onClick={() => this.updateCount(1)}>+</button>
        <button onClick={() => this.updateCount(-1)}>-</button>
        <ul>
          {this.state.history.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
      </div>
    );
  }
}







//7 timer UI
class Timer extends React.Component {
  state = { seconds: 0 };

  render() {
    return (
      <div>
        <h2>{this.state.seconds}</h2>
        <button onClick={() => this.setState({ seconds: this.state.seconds + 1 })}>+1</button>
        <button onClick={() => this.setState({ seconds: this.state.seconds - 1 })}>-1</button>
        <button onClick={() => this.setState({ seconds: 0 })}>Reset</button>
      </div>
    );
  }
}







//8 Dropdown filter
import React from 'react';

class DropdownFilter extends React.Component {
  state = {
    filter: "All",
    products: ["Phone", "Laptop", "Tablet", "TV"]
  };
  render() {
    const filtered =
      this.state.filter === "All"
        ? this.state.products
        : this.state.products.filter(p => p.startsWith("T"));

    return (
      <div>
        <select onChange={e => this.setState({ filter: e.target.value })}>
          <option>All</option>
          <option>Starts with T</option>
        </select>

        <ul>
          {filtered.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </div>
    );
  }
}