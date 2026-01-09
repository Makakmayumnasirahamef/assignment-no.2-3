// Assignment 1 counter v2 (useState)
import { useState } from "react";

function CounterV2() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const validStep = step === 0 ? 1 : step;

  return (
    <div>
      <h2>Count: {count}</h2>

      <input
        type="number"
        value={step}
        onChange={(e) => setStep(Number(e.target.value) || 1)}
      />

      <br /><br />

      <button onClick={() => setCount(count + validStep)}>+</button>
      <button onClick={() => setCount(count - validStep)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount(count * 2)}>Double</button>
    </div>
  );
}

export default CounterV2;








//2 assignmnet like button
import { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <div>
      <button onClick={() => setLiked(!liked)}>
        {liked ? "Liked ✅" : "Like"}
      </button>

      {liked && <p>You liked this</p>}
    </div>
  );
}

export default LikeButton;







//3 assignment simple form
import { useState } from "react";

function SimpleForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setData({ name, email, password });
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setData(null);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name}
          onChange={(e) => setName(e.target.value)} />

        <input placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} />

        <button type="submit">Submit</button>
        <button type="button" onClick={clearForm}>Clear</button>
      </form>

      {data && (
        <div>
          <h4>Submitted Data</h4>
          <p>Name: {data.name}</p>
          <p>Email: {data.email}</p>
          <p>Password: {data.password}</p>
        </div>
      )}
    </div>
  );
}

export default SimpleForm;







//4 assignment todo list
import { useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (!text) return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{ textDecoration: todo.done ? "line-through" : "none" }}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;







//5 assignment mini shopping
import { useState } from "react";

function ShoppingCart() {
  const prices = { apple: 10, banana: 5, mango: 20 };
  const [cart, setCart] = useState({ apple: 0, banana: 0, mango: 0 });

  const add = (item) => {
    setCart({ ...cart, [item]: cart[item] + 1 });
  };

  const remove = (item) => {
    if (cart[item] > 0)
      setCart({ ...cart, [item]: cart[item] - 1 });
  };

  const totalItems = cart.apple + cart.banana + cart.mango;
  const totalPrice =
    cart.apple * prices.apple +
    cart.banana * prices.banana +
    cart.mango * prices.mango;

  return (
    <div>
      {Object.keys(cart).map(item => (
        <div key={item}>
          <h4>{item} (₹{prices[item]})</h4>
          <button onClick={() => add(item)}>+</button>
          <button onClick={() => remove(item)}>-</button>
          <span> Qty: {cart[item]}</span>
        </div>
      ))}

      <h3>Total Items: {totalItems}</h3>
      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
}

export default ShoppingCart;







//6 assignment convert class hooks
import React from 'react';

class CounterClass extends React.Component {
  state = { count: 0 };

  render() {
    return (
      <div>
        <h2>{this.state.count}</h2>
        <button onClick={() =>
          this.setState({ count: this.state.count + 1 })
        }>
          +
        </button>
      </div>
    );
  }
}







// 7 assignment hook rules
//    Q1 Why must hooks be called at top level ?
//    Ans: React needs a fixed hook order to manage state correctly.


//    Q2 Why can't hooks be called inside loops ?
//    Ans: Conditional hooks break the hook order and cause bugs.


//    Q3 What does useState return ?
//    Ans: An array: [state, setStateFunction].

