import { useState } from "react"
import AccordionList from "./components/AccordionList"
const faqs = [
  {
    id: 1,
    title: 'First Item',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.'
  },
  {
    id: 2,
    title: 'Second Item',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.'
  },
  {
    id: 3,
    title: 'Third Item',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.'
  }
]


const questions = [
  {
    id: 1,
    title: 'First Question',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.'
  },
  {
    id: 2,
    title: 'Second Question',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.'
  },
  {
    id: 3,
    title: 'Third Question',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.'
  }
]
function App() {




  // 👇 Your logic goes here
  function sayHello() {
    alert('Hi there')
  }


  const anotherMessage = function () {
    alert('Ciao Ciao')
  }

  const greetings = () => {
    alert('Greetings')
  }


  // React State *useState hook
  /*   let counterState = useState(0)
    console.log(counter);
    const counter = counterState[0] // the initial value is in position 0
    const setCounter = counterState[1]
    setCounter(6) */



  /*   function increment(){
      counter++
      console.log(counter);
      
    } */

  const [counter, setCounter] = useState(0)
  const [count, setCount] = useState(0)


  function increment() {
    setCounter(counter + 1)
  }
  // 👇 Your markup goes here
  return (
    <>



      <AccordionList list={faqs} />


      <AccordionList list={questions} />


      <hr />

      <h1>State+Events</h1>


      {/* <button onClick={() => counter++}>Increment</button> */}
      {/* <button onClick={increment}>Increment</button> */}


      {/* counter++ */}
      {/* counter = counter + 1 */}
      <div>{count}</div>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      <div>{counter}</div>
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
      <button onClick={increment}>Increment</button>

      <button onClick={() => setCounter(counter - 1)}>Decrement</button>

      <button onClick={sayHello}>Click me</button>

      <button onClick={anotherMessage}>Say Ciao</button>

      <button onClick={greetings}>Say greetings</button>

      <button onClick={() => alert('Hey You!')}>Say Hey You</button>








    </>
  )
}

export default App
