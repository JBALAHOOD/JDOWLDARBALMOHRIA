import React, { useState } from 'react'
import { Trophy, Play, Clock, Star, CheckCircle, XCircle } from 'lucide-react'

const Tests = () => {
  const [selectedTest, setSelectedTest] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [isTestActive, setIsTestActive] = useState(false)
  const [userAnswer, setUserAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [timeLeft, setTimeLeft] = useState(60)

  const testTypes = [
    {
      id: 'quick',
      title: 'ፈጣን ፈተና',
      description: '፲ ጥያቄዎች በ፩ ደቂቃ',
      questions: 10,
      time: 60,
      difficulty: 'ቀላል',
      color: 'from-emerald-500 to-sky-500'
    },
    {
      id: 'medium',
      title: 'መካከለኛ ፈተና',
      description: '፳ ጥያቄዎች በ፫ ደቂቃ',
      questions: 20,
      time: 180,
      difficulty: 'መካከለኛ',
      color: 'from-amber-500 to-orange-500'
    },
    {
      id: 'advanced',
      title: 'የላቀ ፈተና',
      description: '፴ ጥያቄዎች በ፭ ደቂቃ',
      questions: 30,
      time: 300,
      difficulty: 'ከባድ',
      color: 'from-purple-500 to-pink-500'
    }
  ]

  const generateQuestion = () => {
    const num1 = Math.floor(Math.random() * 12) + 1
    const num2 = Math.floor(Math.random() * 12) + 1
    return {
      question: `${num1} × ${num2}`,
      answer: num1 * num2,
      num1,
      num2
    }
  }

  const [currentQuestionData, setCurrentQuestionData] = useState(generateQuestion())

  const startTest = (testType) => {
    setSelectedTest(testType)
    setIsTestActive(true)
    setCurrentQuestion(0)
    setScore(0)
    setTimeLeft(testType.time)
    setCurrentQuestionData(generateQuestion())
    setUserAnswer('')
    setShowResult(false)
  }

  const submitAnswer = () => {
    const isCorrect = parseInt(userAnswer) === currentQuestionData.answer
    if (isCorrect) {
      setScore(score + 1)
    }
    
    if (currentQuestion + 1 >= selectedTest.questions) {
      setIsTestActive(false)
      setShowResult(true)
    } else {
      setCurrentQuestion(currentQuestion + 1)
      setCurrentQuestionData(generateQuestion())
      setUserAnswer('')
    }
  }

  const resetTest = () => {
    setIsTestActive(false)
    setSelectedTest(null)
    setShowResult(false)
    setCurrentQuestion(0)
    setScore(0)
    setUserAnswer('')
  }

  if (showResult) {
    const percentage = Math.round((score / selectedTest.questions) * 100)
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="card-gradient p-8 text-center">
            <div className={`w-20 h-20 bg-gradient-to-br ${percentage >= 70 ? 'from-emerald-500 to-sky-500' : 'from-amber-500 to-orange-500'} rounded-full flex items-center justify-center mx-auto mb-6`}>
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4 amharic-text">ፈተናው ተጠናቅቋል!</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-emerald-600 amharic-text">{score === 0 ? '0' : score === 1 ? '፩' : score === 2 ? '፪' : score === 3 ? '፫' : score === 4 ? '፬' : score === 5 ? '፭' : score === 6 ? '፮' : score === 7 ? '፯' : score === 8 ? '፰' : score === 9 ? '፱' : score === 10 ? '፲' : score === 11 ? '፲፩' : score === 12 ? '፲፪' : score === 13 ? '፲፫' : score === 14 ? '፲፬' : score === 15 ? '፲፭' : score === 16 ? '፲፮' : score === 17 ? '፲፯' : score === 18 ? '፲፰' : score === 19 ? '፲፱' : score === 20 ? '፳' : score === 21 ? '፳፩' : score === 22 ? '፳፪' : score === 23 ? '፳፫' : score === 24 ? '፳፬' : score === 25 ? '፳፭' : score === 26 ? '፳፮' : score === 27 ? '፳፯' : score === 28 ? '፳፰' : score === 29 ? '፳፱' : score === 30 ? '፴' : score}</div>
                <div className="text-sm text-gray-600 amharic-text">ትክክለኛ መልሶች</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-sky-600 amharic-text">{percentage === 0 ? '0' : percentage === 10 ? '፲' : percentage === 20 ? '፳' : percentage === 30 ? '፴' : percentage === 40 ? '፵' : percentage === 50 ? '፶' : percentage === 60 ? '፷' : percentage === 70 ? '፸' : percentage === 80 ? '፹' : percentage === 90 ? '፺' : percentage === 100 ? '፩፻' : percentage}%</div>
                <div className="text-sm text-gray-600 amharic-text">ውጤት</div>
              </div>
            </div>
            
            <div className="mb-6">
              {percentage >= 90 && (
                <div className="text-emerald-600 font-medium amharic-text">በጣም ጥሩ! ድንቅ አፈጻጸም 🌟</div>
              )}
              {percentage >= 70 && percentage < 90 && (
                <div className="text-sky-600 font-medium amharic-text">በጣም ጥሩ! መሻሻል ይቀጥሉ 👍</div>
              )}
              {percentage >= 50 && percentage < 70 && (
                <div className="text-amber-600 font-medium amharic-text">ጥሩ፣ የበለጠ መሻሻል ይችላሉ 💪</div>
              )}
              {percentage < 50 && (
                <div className="text-orange-600 font-medium amharic-text">ተጨማሪ ልምምድ ያስፈልጋል 📚</div>
              )}
            </div>
            
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => startTest(selectedTest)}
                className="btn-primary flex items-center gap-2 amharic-text"
              >
                <Play className="w-5 h-5" />
                ፈተናን እንደገና
              </button>
              <button
                onClick={resetTest}
                className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-all duration-200 amharic-text"
              >
                ሌላ ፈተና
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (isTestActive) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Test Header */}
          <div className="card-gradient p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900 amharic-text">{selectedTest.title}</h2>
                <p className="text-gray-600 amharic-text">ጥያቄ {currentQuestion + 1 === 1 ? '፩' : currentQuestion + 1 === 2 ? '፪' : currentQuestion + 1 === 3 ? '፫' : currentQuestion + 1 === 4 ? '፬' : currentQuestion + 1 === 5 ? '፭' : currentQuestion + 1 === 6 ? '፮' : currentQuestion + 1 === 7 ? '፯' : currentQuestion + 1 === 8 ? '፰' : currentQuestion + 1 === 9 ? '፱' : currentQuestion + 1 === 10 ? '፲' : currentQuestion + 1 === 11 ? '፲፩' : currentQuestion + 1 === 12 ? '፲፪' : currentQuestion + 1 === 13 ? '፲፫' : currentQuestion + 1 === 14 ? '፲፬' : currentQuestion + 1 === 15 ? '፲፭' : currentQuestion + 1 === 16 ? '፲፮' : currentQuestion + 1 === 17 ? '፲፯' : currentQuestion + 1 === 18 ? '፲፰' : currentQuestion + 1 === 19 ? '፲፱' : currentQuestion + 1 === 20 ? '፳' : currentQuestion + 1 === 21 ? '፳፩' : currentQuestion + 1 === 22 ? '፳፪' : currentQuestion + 1 === 23 ? '፳፫' : currentQuestion + 1 === 24 ? '፳፬' : currentQuestion + 1 === 25 ? '፳፭' : currentQuestion + 1 === 26 ? '፳፮' : currentQuestion + 1 === 27 ? '፳፯' : currentQuestion + 1 === 28 ? '፳፰' : currentQuestion + 1 === 29 ? '፳፱' : currentQuestion + 1 === 30 ? '፴' : currentQuestion + 1} ከ {selectedTest.questions === 10 ? '፲' : selectedTest.questions === 20 ? '፳' : selectedTest.questions === 30 ? '፴' : selectedTest.questions}</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600 amharic-text">{timeLeft === 0 ? '0' : timeLeft <= 60 ? (timeLeft === 1 ? '፩' : timeLeft === 2 ? '፪' : timeLeft === 3 ? '፫' : timeLeft === 4 ? '፬' : timeLeft === 5 ? '፭' : timeLeft === 6 ? '፮' : timeLeft === 7 ? '፯' : timeLeft === 8 ? '፰' : timeLeft === 9 ? '፱' : timeLeft === 10 ? '፲' : timeLeft === 11 ? '፲፩' : timeLeft === 12 ? '፲፪' : timeLeft === 13 ? '፲፫' : timeLeft === 14 ? '፲፬' : timeLeft === 15 ? '፲፭' : timeLeft === 16 ? '፲፮' : timeLeft === 17 ? '፲፯' : timeLeft === 18 ? '፲፰' : timeLeft === 19 ? '፲፱' : timeLeft === 20 ? '፳' : timeLeft === 30 ? '፴' : timeLeft === 40 ? '፵' : timeLeft === 50 ? '፶' : timeLeft === 60 ? '፷' : timeLeft) : timeLeft}</div>
                <div className="text-sm text-gray-600 amharic-text">ሰከንድ</div>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-sky-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / selectedTest.questions) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="card-gradient p-8 text-center">
            <div className="mb-8">
              <h3 className="text-4xl font-bold text-gray-900 mb-4 amharic-text">
                {currentQuestionData.num1 === 1 ? '፩' : currentQuestionData.num1 === 2 ? '፪' : currentQuestionData.num1 === 3 ? '፫' : currentQuestionData.num1 === 4 ? '፬' : currentQuestionData.num1 === 5 ? '፭' : currentQuestionData.num1 === 6 ? '፮' : currentQuestionData.num1 === 7 ? '፯' : currentQuestionData.num1 === 8 ? '፰' : currentQuestionData.num1 === 9 ? '፱' : currentQuestionData.num1 === 10 ? '፲' : currentQuestionData.num1 === 11 ? '፲፩' : currentQuestionData.num1 === 12 ? '፲፪' : currentQuestionData.num1} × {currentQuestionData.num2 === 1 ? '፩' : currentQuestionData.num2 === 2 ? '፪' : currentQuestionData.num2 === 3 ? '፫' : currentQuestionData.num2 === 4 ? '፬' : currentQuestionData.num2 === 5 ? '፭' : currentQuestionData.num2 === 6 ? '፮' : currentQuestionData.num2 === 7 ? '፯' : currentQuestionData.num2 === 8 ? '፰' : currentQuestionData.num2 === 9 ? '፱' : currentQuestionData.num2 === 10 ? '፲' : currentQuestionData.num2 === 11 ? '፲፩' : currentQuestionData.num2 === 12 ? '፲፪' : currentQuestionData.num2} = ?
              </h3>
              <p className="text-gray-600 amharic-text">ትክክለኛውን መልስ ይጻፉ</p>
            </div>

            <div className="mb-6">
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && userAnswer && submitAnswer()}
                className="w-32 h-16 text-3xl font-bold text-center border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none"
                placeholder="?"
                autoFocus
              />
            </div>

            <button
              onClick={submitAnswer}
              disabled={!userAnswer}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion + 1 >= selectedTest.questions ? 'ፈተናን ጨርስ' : 'ቀጣይ ጥያቄ'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-sky-100 px-6 py-3 rounded-full mb-6">
            <Trophy className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-medium amharic-text">ፈተናዎች</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 amharic-text">
            <span className="text-gradient">እውቀትዎን ይፈትሹ</span>
          </h1>
          <p className="text-xl text-gray-600 mb-4 amharic-text">ለደረጃዎ ተስማሚ የሆነ ፈተና ይምረጡ</p>
        </div>

        {/* Test Types */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testTypes.map((test) => (
            <div key={test.id} className="card-gradient p-6 hover:scale-105 transition-all duration-300">
              <div className={`w-16 h-16 bg-gradient-to-br ${test.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center amharic-text">{test.title}</h3>
              <p className="text-gray-600 text-center mb-4 amharic-text">{test.description}</p>
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 amharic-text">የጥያቄዎች ብዛት:</span>
                  <span className="font-medium">{test.questions}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 amharic-text">ጊዜ:</span>
                  <span className="font-medium">{Math.floor(test.time / 60)} ደቂቃ</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 amharic-text">ደረጃ:</span>
                  <span className="font-medium amharic-text">{test.difficulty}</span>
                </div>
              </div>
              
              <button
                onClick={() => startTest(test)}
                className="w-full btn-primary flex items-center justify-center gap-2 amharic-text"
              >
                <Play className="w-5 h-5" />
                ፈተናን ጀምር
              </button>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="card-gradient p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 text-center amharic-text">የፈተና ምክሮች</h3>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <Clock className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <h4 className="font-medium text-gray-900 mb-1 amharic-text">የጊዜ አያያዝ</h4>
              <p className="text-sm text-gray-600 amharic-text">በአንድ ጥያቄ ላይ ብዙ ጊዜ አያሳልፉ</p>
            </div>
            <div>
              <CheckCircle className="w-8 h-8 text-sky-600 mx-auto mb-2" />
              <h4 className="font-medium text-gray-900 mb-1 amharic-text">ትኩረት</h4>
              <p className="text-sm text-gray-600 amharic-text">ከመመለስ በፊት ጥያቄውን በጥንቃቄ ያንብቡ</p>
            </div>
            <div>
              <Star className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <h4 className="font-medium text-gray-900 mb-1 amharic-text">ልምምድ</h4>
              <p className="text-sm text-gray-600 amharic-text">ብዙ ሲለማመዱ አፈጻጸምዎ ይሻሻላል</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tests