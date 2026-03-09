import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import quizData from '../data/quizData.js'

function Quiz() {
  const { subject } = useParams()
  const navigate = useNavigate()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [questions, setQuestions] = useState([])

  useEffect(() => {
    const subjectKey = subject.replace(/-/g, '-')
    if (quizData[subjectKey]) {
      setQuestions(quizData[subjectKey])
    } else {
      navigate('/courses')
    }
  }, [subject, navigate])

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...userAnswers]
    newAnswers[currentQuestionIndex] = answerIndex
    setUserAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (userAnswers[currentQuestionIndex] === undefined) {
      alert('Please select an answer.')
      return
    }
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const submitQuiz = () => {
    if (userAnswers[currentQuestionIndex] === undefined) {
      alert('Please select an answer.')
      return
    }

    // Calculate score
    let correctCount = 0
    questions.forEach((question, index) => {
      if (userAnswers[index] === question.answer) {
        correctCount++
      }
    })
    setScore(correctCount)

    // Mark quiz as completed in localStorage
    localStorage.setItem(`quizCompleted_${subject}`, 'true')

    setShowResults(true)
  }

  const restartQuiz = () => {
    setCurrentQuestionIndex(0)
    setUserAnswers([])
    setShowResults(false)
    setScore(0)
  }

  const goHome = () => {
    navigate('/courses')
  }

  if (questions.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (showResults) {
    const percentage = Math.round((score / questions.length) * 100)

    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="mx-auto max-w-2xl px-4">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">Quiz Completed!</h1>

            <div className="text-center mb-8">
              <div className="text-2xl font-semibold text-gray-900 mb-2">
                You scored {score} out of {questions.length}
              </div>
              <div className="text-lg text-gray-600">
                Percentage: {percentage}%
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h2 className="text-xl font-semibold text-gray-900">Review Your Answers</h2>
              {questions.map((question, index) => {
                const userAnswer = userAnswers[index]
                const isCorrect = userAnswer === question.answer
                return (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${
                      isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <p className="font-medium text-gray-900 mb-2">
                      Question {index + 1}: {question.question}
                    </p>
                    <p className="text-sm text-gray-700 mb-1">
                      Your Answer: {question.options[userAnswer]}
                    </p>
                    <p className={`text-sm font-medium ${
                      isCorrect ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {isCorrect ? 'Correct!' : `Incorrect. Correct answer: ${question.options[question.answer]}`}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={restartQuiz}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Restart Quiz
              </button>
              <button
                onClick={goHome}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Back to Courses
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-2xl px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2 capitalize">
              {subject.replace(/-/g, ' ')} Quiz
            </h1>
            <p className="text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <label
                  key={index}
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                    userAnswers[currentQuestionIndex] === index
                      ? 'bg-blue-50 border-blue-300'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <input
                    type="radio"
                    name="answer"
                    value={index}
                    checked={userAnswers[currentQuestionIndex] === index}
                    onChange={() => handleAnswerSelect(index)}
                    className="mr-3"
                  />
                  <span className="text-gray-900">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            {currentQuestionIndex < questions.length - 1 ? (
              <button
                onClick={nextQuestion}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                onClick={submitQuiz}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Submit Quiz
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Quiz