import React, { useState } from "react";
import { motion } from "framer-motion";
import "./index.css";

const CAUSES = [
  { id: 1, name: "Materiales", correct: "Materiales" },
  { id: 2, name: "Métodos", correct: "Métodos" },
  { id: 3, name: "Mano de obra", correct: "Mano de obra" },
  { id: 4, name: "Maquinaria", correct: "Maquinaria" },
  { id: 5, name: "Medio ambiente", correct: "Medio ambiente" },
  { id: 6, name: "Medición", correct: "Medición" }
];

const BRANCHES = ["Materiales","Métodos","Mano de obra","Maquinaria","Medio ambiente","Medición"];

export default function App() {
  const [placements, setPlacements] = useState({});
  const [showResult, setShowResult] = useState(false);

  function handleDrop(branch, cause) {
    setPlacements((prev) => ({ ...prev, [cause.id]: branch }));
  }

  function getColor(cause) {
    if (!showResult) return "#fff";
    return placements[cause.id] === cause.correct ? "#a7f3d0" : "#fecaca";
  }

  const correctCount = CAUSES.filter(c=>placements[c.id]===c.correct).length;

  return (
    <div className="app">
      <header className="top">
        <h1>Ishikawa Drag & Drop</h1>
        <div className="sub">Arrastrá cada causa a la rama correcta</div>
      </header>

      <main className="main">
        <div className="branches">
          {BRANCHES.map((b,i)=>(<div key={i} className="branch">{b}</div>))}
        </div>

        <div className="cards">
          {CAUSES.map(c => (
            <motion.div
              key={c.id}
              className="card"
              drag="x"
              dragConstraints={{ left: -100, right: 100 }}
              dragElastic={0.5}
              style={{backgroundColor: getColor(c)}}
            >
              {c.name}
              <div className="drop-buttons">
                {BRANCHES.map((b,j)=>(<button key={j} onClick={()=>handleDrop(b,c)}>{b}</button>))}
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="foot">
        {!showResult ? (
          <button className="btn" onClick={()=>setShowResult(true)}>Verificar</button>
        ) : (
          <div>
            <p>Puntaje: {correctCount} / {CAUSES.length}</p>
            <button className="btn" onClick={()=>{setPlacements({}); setShowResult(false);}}>Reiniciar</button>
          </div>
        )}
      </footer>
    </div>
  );
}
