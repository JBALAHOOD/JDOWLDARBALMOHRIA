import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calculator, Download, Play, Star } from 'lucide-react'

const Tables = () => {
  const [selectedTable, setSelectedTable] = useState(null)
  const tables = Array.from({ length: 12 }, (_, i) => i + 1)

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-sky-100 px-6 py-3 rounded-full mb-6">
            <Calculator className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-medium amharic-text">የማባዛት ጠረጴዛዎች</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="text-gradient amharic-text">ሁሉም የማባዛት ጠረጴዛዎች</span>
          </h1>
          <p className="text-xl text-gray-600 mb-4 amharic-text">ማንኛውንም የማባዛት ጠረጴዛ ይምረጡ እና መማር ይጀምሩ</p>
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {tables.map((table) => (
            <div
              key={table}
              className={`card-gradient p-6 hover:scale-105 transition-all duration-300 group ${
                selectedTable === table ? 'ring-2 ring-emerald-500' : ''
              }`}
              onMouseEnter={() => setSelectedTable(table)}
              onMouseLeave={() => setSelectedTable(null)}
            >
              {/* Table Header */}
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-200">
                  <span className="text-white font-bold text-2xl">{table}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1 amharic-text">የ{table === 1 ? '፩' : table === 2 ? '፪' : table === 3 ? '፫' : table === 4 ? '፬' : table === 5 ? '፭' : table === 6 ? '፮' : table === 7 ? '፯' : table === 8 ? '፰' : table === 9 ? '፱' : table === 10 ? '፲' : table === 11 ? '፲፩' : '፲፪'} ጠረጴዛ</h3>
              </div>

              {/* Table Preview */}
              <div className="space-y-2 mb-6">
                {[1, 2, 3].map((multiplier) => (
                  <div key={multiplier} className="flex justify-between items-center text-sm bg-gray-50 rounded-lg px-3 py-2">
                    <span className="text-gray-700 amharic-text">{table === 1 ? '፩' : table === 2 ? '፪' : table === 3 ? '፫' : table === 4 ? '፬' : table === 5 ? '፭' : table === 6 ? '፮' : table === 7 ? '፯' : table === 8 ? '፰' : table === 9 ? '፱' : table === 10 ? '፲' : table === 11 ? '፲፩' : '፲፪'} × {multiplier === 1 ? '፩' : multiplier === 2 ? '፪' : '፫'}</span>
                    <span className="font-bold text-emerald-600 amharic-text">{table * multiplier === 1 ? '፩' : table * multiplier === 2 ? '፪' : table * multiplier === 3 ? '፫' : table * multiplier === 4 ? '፬' : table * multiplier === 5 ? '፭' : table * multiplier === 6 ? '፮' : table * multiplier === 7 ? '፯' : table * multiplier === 8 ? '፰' : table * multiplier === 9 ? '፱' : table * multiplier === 10 ? '፲' : table * multiplier === 11 ? '፲፩' : table * multiplier === 12 ? '፲፪' : table * multiplier === 13 ? '፲፫' : table * multiplier === 14 ? '፲፬' : table * multiplier === 15 ? '፲፭' : table * multiplier === 16 ? '፲፮' : table * multiplier === 17 ? '፲፯' : table * multiplier === 18 ? '፲፰' : table * multiplier === 19 ? '፲፱' : table * multiplier === 20 ? '፳' : table * multiplier === 21 ? '፳፩' : table * multiplier === 22 ? '፳፪' : table * multiplier === 23 ? '፳፫' : table * multiplier === 24 ? '፳፬' : table * multiplier === 25 ? '፳፭' : table * multiplier === 26 ? '፳፮' : table * multiplier === 27 ? '፳፯' : table * multiplier === 28 ? '፳፰' : table * multiplier === 29 ? '፳፱' : table * multiplier === 30 ? '፴' : table * multiplier === 31 ? '፴፩' : table * multiplier === 32 ? '፴፪' : table * multiplier === 33 ? '፴፫' : table * multiplier === 34 ? '፴፬' : table * multiplier === 35 ? '፴፭' : table * multiplier === 36 ? '፴፮' : table * multiplier}</span>
                  </div>
                ))}
                <div className="text-center text-gray-400 text-xs py-1">...</div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <Link
                  to={`/table${table}`}
                  className="w-full btn-primary flex items-center justify-center gap-2 text-sm"
                >
                  <Play className="w-4 h-4" />
                  <span className="amharic-text">ጠረጴዛን ይማሩ</span>
                </Link>
                <button className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-2 text-sm">
                  <Download className="w-4 h-4" />
                  <span className="amharic-text">ማተም</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card-gradient p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1 amharic-text">፲፪</h3>
            <p className="text-gray-600 amharic-text">የማባዛት ጠረጴዛዎች ይገኛሉ</p>
          </div>

          <div className="card-gradient p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1 amharic-text">፩፻፵፬</h3>
            <p className="text-gray-600 amharic-text">የማባዛት እኩልታዎች</p>
          </div>

          <div className="card-gradient p-6 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">∞</h3>
            <p className="text-gray-600 amharic-text">የመማሪያ ልምምዶች</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tables