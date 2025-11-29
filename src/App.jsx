
import { useState } from "react";
import topics from "./data";
import "./styles.css";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [currentTopic, setCurrentTopic] = useState(null);
  const [answers, setAnswers] = useState([]);

  return (
    <div className="app">
      {screen === "home" && (
        <div>
          <h1>Revise With Me – Physics (Part 1) Motion, forces and energy</h1>
          <h2>Select a Topic</h2>
          <ul>
            {topics.map((t, i) => (
              <li key={i} onClick={() => { setCurrentTopic(t); setScreen("summary"); }}>
                {t.title}
              </li>
            ))}
          </ul>
        </div>
      )}

      {screen === "summary" && (
        <div>
          <h2>{currentTopic.title}</h2>
          <p>{currentTopic.summary}</p>
          <button onClick={() => setScreen("quiz")}>Start Quiz</button>
        </div>
      )}

      {screen === "quiz" && (
        <div>
          <h2>{currentTopic.title} – Quiz</h2>
          {currentTopic.questions.map((q, i) => (
            <div key={i}>
              <p><strong>Q{i+1}.</strong> {q.question}</p>
              {q.options.map((op, j) => (
                <label key={j}>
                  <input type="radio" name={"q"+i}
                    onChange={()=>{
                      const a=[...answers];
                      a[i]=j; setAnswers(a);
                    }}
                  /> {op}
                </label>
              ))}
            </div>
          ))}
          <button onClick={()=>setScreen("result")}>Submit</button>
        </div>
      )}

      {screen === "result" && (
        <div>
          <h2>Results</h2>
          <p>Your score: {answers.reduce((s,a,i)=> a===currentTopic.questions[i].answer ? s+1 : s , 0)} / {currentTopic.questions.length}</p>

          {currentTopic.questions.map((q,i)=>(
            <div key={i}>
              <p><strong>Q{i+1}.</strong> {q.question}</p>
              <p>Your answer: {q.options[answers[i]] || "No answer"}</p>
              <p>Correct answer: {q.options[q.answer]}</p>
            </div>
          ))}

          <button onClick={()=>setScreen("home")}>Back to Topics</button>
        </div>
      )}

      <footer>Powered by Yvez Consult @2025</footer>
    </div>
  );
}
