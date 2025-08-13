import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calculator, Star, Trophy, Download, ArrowLeft, Sparkles, Play, BookOpen } from 'lucide-react'

const Home = () => {
  const [selectedTable, setSelectedTable] = useState(null)
  const tables = Array.from({ length: 12 }, (_, i) => i + 1)

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-br from-emerald-200/30 to-sky-200/30 rounded-full blur-xl animate-pulse" />
          <div className="absolute bottom-20 left-10 w-32 h-32 bg-gradient-to-br from-amber-200/30 to-emerald-200/30 rounded-full blur-xl animate-bounce" />
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-sky-200/40 to-amber-200/40 rounded-full blur-lg animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-sky-100 px-6 py-3 rounded-full mb-6">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span className="text-emerald-800 font-medium amharic-text">በደስታ ይማሩ</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 amharic-text">
              <span className="text-gradient">የማባዛት ጠረጴዛዎች</span>
              <br />
              <span className="text-2xl md:text-4xl text-gray-700">በይነተገናኝ</span>
            </h1>
            <p className="text-xl text-gray-600 mb-4 amharic-text">ከ፩ እስከ ፲፪ ያሉትን የማባዛት ጠረጴዛዎች በአስደሳች መንገድ ይማሩ</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/tables" className="btn-primary flex items-center gap-2 amharic-text">
              <Calculator className="w-5 h-5" />
              አሁን መማር ይጀምሩ
            </Link>
            <Link to="/tests" className="bg-white text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl border border-gray-200 flex items-center gap-2 amharic-text">
              <Trophy className="w-5 h-5" />
              እራስዎን ይፈትሹ
            </Link>
          </div>
        </div>
      </section>

      {/* Main Tables Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-sky-100 px-6 py-3 rounded-full mb-6">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span className="text-emerald-800 font-medium amharic-text">የይነተገናኝ ማባዛት ጠረጴዛዎች</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 amharic-text">
              የሚፈልጉትን ጠረጴዛ ይምረጡ
            </h2>
            <p className="text-xl text-gray-600 amharic-text">
              የሚፈልጉትን ጠረጴዛ ይምረጡ
            </p>
          </div>

          {/* Multiplication Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12">
            {tables.map((table) => (
              <Link
                key={table}
                to={`/table${table}`}
                className={`card-gradient p-6 text-center hover:scale-105 transition-all duration-300 group ${
                  selectedTable === table ? 'ring-2 ring-emerald-500' : ''
                }`}
                onMouseEnter={() => setSelectedTable(table)}
                onMouseLeave={() => setSelectedTable(null)}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-200">
                  <span className="text-white font-bold text-lg">{table}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1 amharic-text">የ{table === 1 ? '፩' : table === 2 ? '፪' : table === 3 ? '፫' : table === 4 ? '፬' : table === 5 ? '፭' : table === 6 ? '፮' : table === 7 ? '፯' : table === 8 ? '፰' : table === 9 ? '፱' : table === 10 ? '፲' : table === 11 ? '፲፩' : '፲፪'} ጠረጴዛ</h3>
                  <p className="text-sm text-gray-600 amharic-text">የ{table === 1 ? '፩' : table === 2 ? '፪' : table === 3 ? '፫' : table === 4 ? '፬' : table === 5 ? '፭' : table === 6 ? '፮' : table === 7 ? '፯' : table === 8 ? '፰' : table === 9 ? '፱' : table === 10 ? '፲' : table === 11 ? '፲፩' : '፲፪'} ጠረጴዛ</p>
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span className="text-xs text-emerald-600 font-medium amharic-text">ለመማር ይጫኑ</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6">
            <Link to="/tables" className="card-gradient p-6 text-center hover:scale-105 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 amharic-text">ሁሉም ጠረጴዛዎች</h3>
              <p className="text-gray-600 mb-3 amharic-text">ሁሉንም የማባዛት ጠረጴዛዎች ይመልከቱ</p>
            </Link>

            <Link to="/tests" className="card-gradient p-6 text-center hover:scale-105 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 amharic-text">ፈተናዎች</h3>
              <p className="text-gray-600 mb-3 amharic-text">እውቀትዎን ይፈትሹ</p>
            </Link>

            <Link to="/tips" className="card-gradient p-6 text-center hover:scale-105 transition-all duration-300 group">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 amharic-text">የመማሪያ ምክሮች</h3>
              <p className="text-gray-600 mb-3 amharic-text">ለፈጣን መማር ምክሮች</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 amharic-text">
              ለምን የእኛን መድረክ ይመርጣሉ?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 amharic-text">በይነተገናኝ ትምህርት</h3>
              <p className="text-gray-600 amharic-text">የማባዛት ጠረጴዛዎችን በአስደሳች እና በይነተገናኝ መንገድ ይማሩ</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 amharic-text">የተለያዩ ፈተናዎች</h3>
              <p className="text-gray-600 amharic-text">እራስዎን በተለያዩ ጥያቄዎች እና ፈተናዎች ይፈትሹ</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 amharic-text">እድገት ክትትል</h3>
              <p className="text-gray-600 amharic-text">እድገትዎን ይከታተሉ እና አፈጻጸምዎን ለማሻሻል ምክሮች ያግኙ</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home