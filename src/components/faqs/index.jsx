import { useState } from "react";
import './index.css'

function FAQ(){

    const[text1, setText1] = useState(false)
    const[text2, setText2] = useState(false)
    const[text3, setText3] = useState(false)

    const btn1 = ()=>{
        setText1(!text1)
    }

    const btn2 = ()=>{
        setText2(!text2)
    }

    const btn3 = ()=>{
        setText3(!text3)
    }

    return(
        <div className="cart">
            <h1 className="heading">FAQ's</h1>
            <div className="card">
                <div className="under-card">
                    <h1 className="question">What is React?</h1>
                    <button onClick={btn1} className="btn">{text1?"-":"+"}</button>
                </div>
                <div>
                    {/* <br /> */}
                    {/* <hr /> */}
                    {text1 && <p><hr />React, also known as React.js or ReactJS, is an open-source JavaScript library for building user interfaces (UIs), particularly single-page applications. It was developed and is maintained by Facebook.</p>}
                </div>
                
            </div>
            
            

            <div className="card">
                <div className="under-card">
                    <h1 className="question">What are components in React?</h1>
                    <button onClick={btn2} className="btn">{text2?"-":"+"}</button>
                </div>
                <div>
                    {/* <br /> */}
                    {/* <hr /> */}
                    {text2 && <p><hr />Components are the building blocks of a React application. They are reusable pieces of UI that can be class-based or function-based. Each component can manage its own state and props.</p>}
                </div>
                
            </div>

            <div className="card">
                <div className="under-card">
                    <h1 className="question">What is the Virtual DOM in React?</h1>
                    <button onClick={btn3} className="btn">{text3?"-":"+"}</button>
                </div>
                <div>
                    {/* <br /> */}
                    {/* <hr /> */}
                    {text3 && <p><hr />The Virtual DOM is a lightweight copy of the real DOM that React uses to optimize rendering. When the state of an object changes, React updates the Virtual DOM first, compares it with the previous version (using a process called "diffing"), and then efficiently updates the real DOM.</p>}
                </div>
                
            </div>

        </div>
    )
}

export default FAQ

