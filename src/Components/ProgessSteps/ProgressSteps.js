import { useState } from "react";

export default function ProgressSteps() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  let numofstops = 4;

  return (
    <>
      <div className="container">
        <div className="progress-container">
          <div
            className="progress"
            style={{ width: `${((active - 1) / (numofstops - 1)) * 100}%` }}
          ></div>
          {Array.from({ length: numofstops }, (_, i) => i + 1).map((num) => (
            <div className={`circle ${active >= num ? "active" : ""}`}>
              {num}
            </div>
          ))}
          {/* <div className={`circle  ${active > }`}>1</div>
          <div className="circle ">2</div>
          <div className="circle ">3</div>
          <div className="circle ">4</div> */}
        </div>

        <button
          className="btn"
          disabled={active > 1 ? false : true}
          onClick={() => setActive((active) => (active > 1 ? active - 1 : 1))}
        >
          Prev
        </button>
        <button
          className="btn"
          disabled={active < 4 ? false : true}
          onClick={() => setActive((active) => active + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}
