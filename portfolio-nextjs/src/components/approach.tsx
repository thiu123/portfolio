"use client";

import { useState } from "react";

const steps = [
  { name: "Understand the request", text: "I ask what the screen is for before I open the editor. One plain sentence is enough to start." },
  { name: "Think as the person using it", text: "What do they look for first, and what can wait? The order gets decided here, in boxes." },
  { name: "Turn the design into an interface", text: "Real type, spacing and colour, in components that hold their shape on a phone as well as a wide screen." },
  { name: "Connect the data", text: "An API adds waiting, failure and empty shelves. Each of those gets a design too, not just the good day." },
  { name: "Refine the details", text: "Keyboard focus, labels for screen readers, contrast, speed. Try the buttons: this version is finished." },
];

/** One small component, shown at each stage of being built. */
function Sample({ step }: { step: number }) {
  const [count, setCount] = useState(1);
  const [added, setAdded] = useState(false);

  if (step === 0) return <p className="note">A reader wants to buy one book without leaving the page.</p>;
  if (step === 1)
    return (
      <div className="boxes">
        <span className="cover">cover</span>
        <span>title, then author</span>
        <span>price</span>
        <span>how many</span>
        <span className="main">add to cart</span>
      </div>
    );

  const loading = step === 3;
  const finished = step === 4;
  return (
    <div className={`product ${loading ? "loading" : ""}`} aria-busy={loading}>
      <div className="jacket" aria-hidden="true">
        <i />
      </div>
      <div className="facts">
        <p className="title"><span>The River Book</span></p>
        <p><span>Sample author</span></p>
        <p className="price"><span>120,000 VND</span></p>
      </div>
      <div className="buy">
        <div className="count" role="group" aria-label="Quantity">
          <button type="button" aria-label="One less" disabled={!finished || count === 1} onClick={() => { setCount(count - 1); setAdded(false); }}>−</button>
          <output>{count}</output>
          <button type="button" aria-label="One more" disabled={!finished || count === 9} onClick={() => { setCount(count + 1); setAdded(false); }}>+</button>
        </div>
        <button type="button" className="add" disabled={!finished} onClick={() => setAdded(true)}>
          {loading ? "Checking stock" : "Add to cart"}
        </button>
      </div>
      {finished && <p className="said" role="status">{added ? `Added ${count} ${count === 1 ? "copy" : "copies"} to the cart.` : "In stock"}</p>}
    </div>
  );
}

export function Approach() {
  const [step, setStep] = useState(0);

  return (
    <section id="approach" className="approach" aria-labelledby="approach-title">
      <div className="wrap">
        <h2 id="approach-title">How a screen gets made</h2>
        <p className="lead">The same small component, at every step I take it through. Pick a step.</p>
        <div className="bench">
          <ol>
            {steps.map((s, i) => (
              <li key={s.name}>
                <button type="button" aria-pressed={step === i} aria-controls="sample" onClick={() => setStep(i)}>
                  <span className="n">{i + 1}</span>
                  <span>{s.name}</span>
                </button>
                <div className="more" data-open={step === i}><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
          <div id="sample" className="sample">
            <Sample key={step} step={step} />
          </div>
        </div>
      </div>
    </section>
  );
}
