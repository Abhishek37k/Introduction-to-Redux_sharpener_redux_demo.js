const redux = require("redux");

const counterReducer = (state = { counter: 0 }, action) => {
  if (action.type === "increment") {
    return {
      counter: state.counter + 1,
    };
  }
  if (action.type === "decrement") {
    return {
      counter: state.counter - 1,
    };
  }
  return state; 
};

const store = redux.createStore(counterReducer);
console.log(store.getState()); 

const counterSubscriber = () => {
  const state = store.getState();
  console.log(`Counter: ${state.counter}`);
};

store.subscribe(counterSubscriber);

store.dispatch({ type: "increment" }); // Counter: 1
store.dispatch({ type: "increment" }); // Counter: 2
store.dispatch({ type: "increment" }); // Counter: 3
store.dispatch({ type: "increment" }); // Counter: 4
store.dispatch({ type: "increment" }); // Counter: 5

store.dispatch({ type: "decrement" }); // Counter: 4
store.dispatch({ type: "decrement" }); // Counter: 3