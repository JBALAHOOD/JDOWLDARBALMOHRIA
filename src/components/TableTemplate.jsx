import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, Play, BookOpen, ArrowLeft, Volume2, CheckCircle } from 'lucide-react'

// Function to convert numbers to Amharic numerals
const toAmharicNumber = (num) => {
  const amharicNumerals = {
    0: '0', 1: '፩', 2: '፪', 3: '፫', 4: '፬', 5: '፭', 6: '፮', 7: '፯', 8: '፰', 9: '፱',
    10: '፲', 11: '፲፩', 12: '፲፪', 13: '፲፫', 14: '፲፬', 15: '፲፭', 16: '፲፮', 17: '፲፯', 18: '፲፰', 19: '፲፱',
    20: '፳', 21: '፳፩', 22: '፳፪', 23: '፳፫', 24: '፳፬', 25: '፳፭', 26: '፳፮', 27: '፳፯', 28: '፳፰', 29: '፳፱',
    30: '፴', 31: '፴፩', 32: '፴፪', 33: '፴፫', 34: '፴፬', 35: '፴፭', 36: '፴፮', 37: '፴፯', 38: '፴፰', 39: '፴፱',
    40: '፵', 41: '፵፩', 42: '፵፪', 43: '፵፫', 44: '፵፬', 45: '፵፭', 46: '፵፮', 47: '፵፯', 48: '፵፰', 49: '፵፱',
    50: '፶', 51: '፶፩', 52: '፶፪', 53: '፶፫', 54: '፶፬', 55: '፶፭', 56: '፶፮', 57: '፶፯', 58: '፶፰', 59: '፶፱',
    60: '፷', 61: '፷፩', 62: '፷፪', 63: '፷፫', 64: '፷፬', 65: '፷፭', 66: '፷፮', 67: '፷፯', 68: '፷፰', 69: '፷፱',
    70: '፸', 71: '፸፩', 72: '፸፪', 73: '፸፫', 74: '፸፬', 75: '፸፭', 76: '፸፮', 77: '፸፯', 78: '፸፰', 79: '፸፱',
    80: '፹', 81: '፹፩', 82: '፹፪', 83: '፹፫', 84: '፹፬', 85: '፹፭', 86: '፹፮', 87: '፹፯', 88: '፹፰', 89: '፹፱',
    90: '፺', 91: '፺፩', 92: '፺፪', 93: '፺፫', 94: '፺፬', 95: '፺፭', 96: '፺፮', 97: '፺፯', 98: '፺፰', 99: '፺፱',
    100: '፩፻', 108: '፩፻፰', 110: '፩፻፲', 120: '፩፻፳', 132: '፩፻፴፪', 144: '፩፻፵፬'
  }
  return amharicNumerals[num] || num.toString()
}

const TableTemplate = ({ tableNumber }) => {
  const [showAnswers, setShowAnswers] = useState(false)
  const [completedEquations, setCompletedEquations] = useState(new Set())

  const equations = Array.from({ length: 12 }, (_, i) => ({
    multiplier: i + 1,
    result: tableNumber * (i + 1)
  }))

  const printTable = () => {
    const printContent = `
      <html dir="rtl">
        <head>
          <title>የ${tableNumber} ማባዛት ጠረጴዛ</title>
          <style>
            body { 
              font-family: 'Arial', sans-serif; 
              padding: 30px; 
              direction: rtl; 
              background: linear-gradient(135deg, #f0f9ff, #ecfdf5);
            }
            .header { 
              text-align: center; 
              margin-bottom: 40px; 
              padding: 20px;
              background: white;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }
            .equation { 
              font-size: 20px; 
              margin: 15px 0; 
              padding: 15px 25px; 
              background: white;
              border: 2px solid #10b981; 
              border-radius: 12px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              box-shadow: 0 2px 8px rgba(0,0,0,0.05);
            }
            .equation:nth-child(even) {
              background: #f0fdf4;
            }
            .result {
              font-weight: bold;
              color: #059669;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>የ${tableNumber} ማባዛት ጠረጴዛ</h1>
          </div>
          ${equations.map(eq => `
            <div class="equation">
              <span>${tableNumber} × ${eq.multiplier}</span>
              <span class="result">${eq.result}</span>
            </div>
          `).join('')}
        </body>
      </html>
    `
    
    const printWindow = window.open('', '_blank')
    printWindow.document.write(printContent)
    printWindow.document.close()
    printWindow.print()
  }

  const toggleEquation = (index) => {
    const newCompleted = new Set(completedEquations)
    if (newCompleted.has(index)) {
      newCompleted.delete(index)
    } else {
      newCompleted.add(index)
    }
    setCompletedEquations(newCompleted)
  }

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="card-gradient p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link to="/tables" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowRight className="w-5 h-5" />
<span className="amharic-text">ወደ ጠረጴዛዎች ተመለስ</span>
            </Link>
            <div className="flex gap-2">
              {tableNumber > 1 && (
                <Link to={`/table${tableNumber - 1}`} className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}
              {tableNumber < 12 && (
                <Link to={`/table${tableNumber + 1}`} className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-3xl">{tableNumber}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 amharic-text">
              የ{tableNumber} ማባዛት ጠረጴዛ
            </h1>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <button
            onClick={() => setShowAnswers(!showAnswers)}
            className="btn-primary flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            <span className="amharic-text">{showAnswers ? 'መልሶችን ደብቅ' : 'መልሶችን አሳይ'}</span>
          </button>
          <button
            onClick={printTable}
            className="bg-white text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl border border-gray-200 flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            <span className="amharic-text">ጠረጴዛን አትም</span>
          </button>
          <Link
            to="/tests"
            className="bg-amber-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-600 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5" />
            <span className="amharic-text">ራስዎን ይፈትሹ</span>
          </Link>
        </div>

        {/* Equations Grid */}
        <div className="grid gap-4 mb-8">
          {equations.map((equation, index) => (
            <div
              key={index}
              className={`card-gradient p-6 hover:scale-102 transition-all duration-300 cursor-pointer ${
                completedEquations.has(index) ? 'ring-2 ring-emerald-500 bg-emerald-50' : ''
              }`}
              onClick={() => toggleEquation(index)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    completedEquations.has(index) 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {completedEquations.has(index) ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <span className="font-bold amharic-text">{toAmharicNumber(index + 1)}</span>
                    )}
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-900 amharic-text">
                    {toAmharicNumber(tableNumber)} × {toAmharicNumber(equation.multiplier)}
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  {showAnswers && (
                    <div className="text-2xl md:text-3xl font-bold text-emerald-600 amharic-text">
                      = {toAmharicNumber(equation.result)}
                    </div>
                  )}
                  {!showAnswers && (
                    <div className="text-2xl md:text-3xl font-bold text-gray-400">
                      = ?
                    </div>
                  )}
                  <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Volume2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
              
              {/* Progress indicator */}
              <div className="mt-4">
                <div className="text-sm text-gray-600 mb-2">
                  <span className="amharic-text">{completedEquations.has(index) ? 'ተጠናቅቋል!' : 'እንደ ተጠናቀቀ ለማድረግ ይጫኑ'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Summary */}
        <div className="card-gradient p-6 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-4 amharic-text">በዚህ ጠረጴዛ ላይ ያለዎት እድገት</h3>
          <div className="flex justify-center items-center gap-8 mb-4">
            <div>
              <div className="text-3xl font-bold text-emerald-600 amharic-text">{toAmharicNumber(completedEquations.size)}</div>
              <div className="text-sm text-gray-600 amharic-text">ተጠናቅቋል</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-400 amharic-text">{toAmharicNumber(12 - completedEquations.size)}</div>
              <div className="text-sm text-gray-600 amharic-text">ቀርቷል</div>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-sky-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${(completedEquations.size / 12) * 100}%` }}
            />
          </div>
          <p className="text-gray-600">
            <span className="amharic-text">
              {completedEquations.size === 12 
                ? `🎉 እንኳን ደስ አለዎት! የ${tableNumber} ጠረጴዛን አጠናቀዋል` 
                : `${toAmharicNumber(Math.round((completedEquations.size / 12) * 100))}% ተጠናቅቋል`
              }
            </span>
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          {tableNumber > 1 ? (
            <Link to={`/table${tableNumber - 1}`} className="btn-primary flex items-center gap-2">
              <ArrowRight className="w-5 h-5" />
              <span className="amharic-text">የ{toAmharicNumber(tableNumber - 1)} ጠረጴዛ</span>
            </Link>
          ) : (
            <div></div>
          )}
          
          {tableNumber < 12 ? (
            <Link to={`/table${tableNumber + 1}`} className="btn-primary flex items-center gap-2">
              <span className="amharic-text">የ{toAmharicNumber(tableNumber + 1)} ጠረጴዛ</span>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          ) : (
            <Link to="/tests" className="btn-primary flex items-center gap-2">
              <span className="amharic-text">እውቀትዎን ይፈትሹ</span>
              <BookOpen className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default TableTemplate