import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Test from './components/Test'
import Question from './components/Question'
import Score from './components/Score'
import ResponseForm from './components/ResponseForm'
import Temp from './components/Temp'

function App() {
  const [questions, setQuestions] = useState([])
  const [currentIdx, setCurrentIdx] = useState(-1)
  const [score, setScore] = useState(-1)
  const [answer, setAnswer] = useState(false)

  function newQuiz() {
    fetch('https://opentdb.com/api.php?amount=5&type=boolean')
    .then((response) => response.json())
    .then((data) => {
      setQuestions(data['results'])
      setCurrentIdx(0)
      
      setScore(0)
    })
    .catch((err) => console.error("Failed to fetch questions:", err))
  }

  function startQuiz() {
    console.log(questions)
  }

  function submitAnswer() {
    if(currentIdx < 4) {
      console.log(questions)
      // console.log(currentIdx)
      let curr = questions[currentIdx]
      let correct = false
      if(questions[currentIdx]['correct_answer'] == "True") {
        correct = true
      }
      // console.log(questions[currentIdx]['correct_answer'])
      if(answer == correct) {
        setScore(score + 1)
      }
      setCurrentIdx(currentIdx + 1)
      setAnswer(false)
    }
  }

  return (
    <>
      <h1>QUIZ</h1>
      <div>
        <button onClick={newQuiz}>New Quiz</button> 
        <button onClick={startQuiz}>Start</button>
      </div>
      <Question questions={questions} idx={currentIdx} />
      <ResponseForm callbackFunction={setAnswer} />
      <div>
        <button onClick={submitAnswer}>Submit</button>
      </div>
      <Score score={score} />
    </>
  )
}

export default App
