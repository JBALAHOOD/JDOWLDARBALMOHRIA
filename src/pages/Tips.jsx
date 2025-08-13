import React, { useState } from 'react'
import { BookOpen, Lightbulb, Target, Clock, Brain, Star, CheckCircle, ArrowRight } from 'lucide-react'

const Tips = () => {
  const [activeTab, setActiveTab] = useState('strategies')

  const tabs = [
    { id: 'strategies', title: 'የመማሪያ ስልቶች', icon: Brain },
    { id: 'tricks', title: 'የማስታወሻ ዘዴዎች', icon: Lightbulb },
    { id: 'practice', title: 'የልምምድ ምክሮች', icon: Target },
  ]

  const strategies = [
    {
      title: 'ቀላል ጠረጴዛዎች ይጀምሩ',
      description: 'ከ፩፣ ፪፣ ፭፣ ፲ ጠረጴዛዎች ይጀምሩ ምክንያቱም ለመማር ቀላል ናቸው',
      tips: [
        'የ፩ ጠረጴዛ: ማንኛውም ቁጥር × ፩ = ተመሳሳይ ቁጥር',
        'የ፪ ጠረጴዛ: ቁጥሩን ድርብ ያድርጉት (ከራሱ ጋር ይደምሩት)',
        'የ፭ ጠረጴዛ: ውጤቱ በ0 ወይም ፭ ይጨርሳል',
        'የ፲ ጠረጴዛ: ለቁጥሩ ዜሮ ይጨምሩ'
      ],
      color: 'from-emerald-500 to-sky-500'
    },
    {
      title: 'ንድፎችን ይጠቀሙ',
      description: 'በማባዛት ጠረጴዛዎች ውስጥ ያሉ ንድፎችን ያግኙ ለቀላል ማስታወስ',
      tips: [
        'የ፱ ጠረጴዛ: የውጤቱ አሃዞች ድምር = ፱',
        'የ፲፩ ጠረጴዛ: እስከ ፺፱ ድረስ፣ ቁጥሩን ይድገሙ (፲፩×፫=፴፫)',
        'ጥንድ ጠረጴዛዎች: ውጤቱ ሁልጊዜ ጥንድ ነው',
        'የመቀያየር ባህሪ: ፫×፬ = ፬×፫'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'ደረጃ በደረጃ ይማሩ',
      description: 'በሙሉ እስኪቆጣጠሩት ድረስ በአንድ ጊዜ አንድ ጠረጴዛ ይማሩ',
      tips: [
        'ከአንድ ጠረጴዛ ጋር ሙሉ ቀን ያሳልፉ',
        'ቀደም ያሉ ጠረጴዛዎችን በየቀኑ ይገምግሙ',
        'አሁኑን እስኪቆጣጠሩት ድረስ ወደ ቀጣዩ ጠረጴዛ አይሂዱ',
        'ለመቆጣጠር ፈተናዎችን ይጠቀሙ'
      ],
      color: 'from-amber-500 to-orange-500'
    }
  ]

  const tricks = [
    {
      title: 'የ፱ ጠረጴዛ ዘዴዎች',
      description: 'የ፱ ጠረጴዛን ለማስታወስ ቀላል መንገዶች',
      methods: [
        {
          name: 'የጣት ዘዴ',
          steps: [
            '፲ ጣቶችን ወደ ፊት ያንሱ',
            '፱×፬ ለማባዛት፣ አራተኛውን ጣት ያጥፉ',
            'ጣቶችን ይቁጠሩ: ፫ ግራ፣ ፮ ቀኝ = ፴፮'
          ]
        },
        {
          name: 'የመቀነስ ዘዴ',
          steps: [
            '፱×፮ = (፲×፮) - ፮ = ፷ - ፮ = ፶፬',
            'በ፲ ያባዙ ከዚያ የመጀመሪያውን ቁጥር ይቀንሱ'
          ]
        }
      ],
      color: 'from-blue-500 to-indigo-500'
    },
    {
      title: 'የ፲፩ ጠረጴዛ ዘዴዎች',
      description: 'ለ፲፩ ጠረጴዛ ብልህ መንገዶች',
      methods: [
        {
          name: 'ከ፩-፱ ቁጥሮች',
          steps: [
            '፲፩×፪ = ፳፪ (ቁጥሩን ይድገሙ)',
            '፲፩×፯ = ፸፯ (ቁጥሩን ይድገሙ)'
          ]
        },
        {
          name: 'ለትላልቅ ቁጥሮች',
          steps: [
            '፲፩×፳፫: ፪+፫=፭ ይደምሩ፣ በመሃል ያስቀምጡ = ፪፶፫',
            'ድምሩ ከ፱ በላይ ከሆነ፣ ፩ ይውሰዱ'
          ]
        }
      ],
      color: 'from-green-500 to-teal-500'
    }
  ]

  const practiceAdvice = [
    {
      title: 'ዕለታዊ ልምምድ',
      icon: Clock,
      tips: [
        'በቀን ፲፭-፳ ደቂቃ ይለማመዱ',
        'ለመገምገም ቋሚ ጊዜ ይምረጡ',
        'አጭር የእረፍት ጊዜዎችን ይጠቀሙ',
        'ከመተኛት በፊት ጠረጴዛዎችን ይገምግሙ'
      ]
    },
    {
      title: 'የስልጠና ዘዴዎች',
      icon: Target,
      tips: [
        'ጠረጴዛዎችን በእጅ ይጻፉ',
        'የትምህርት ካርዶችን ይጠቀሙ',
        'የማባዛት ጨዋታዎችን ይጫወቱ',
        'በመደበኛነት ራስዎን ይፈትሹ'
      ]
    },
    {
      title: 'ማበረታቻ እና ሽልማቶች',
      icon: Star,
      tips: [
        'ሊሳካ የሚችል ትናንሽ ግቦችን ያስቀምጡ',
        'ጠረጴዛን በሚቆጣጠሩበት ጊዜ ራስዎን ይሸልሙ',
        'እድገትዎን በእይታ ይከታተሉ',
        'ትናንሽ ስኬቶችን ያክብሩ'
      ]
    }
  ]

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-sky-100 px-6 py-3 rounded-full mb-6">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            <span className="text-emerald-800 font-medium amharic-text">የትምህርት ምክሮች</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="text-gradient amharic-text">በብልህነት ይማሩ</span>
          </h1>
          <p className="text-xl text-gray-600 mb-4 amharic-text">የማባዛት ጠረጴዛዎችን በቀላሉ ለመማር ምክሮች እና ዘዴዎች</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <div className="text-right">
                  <div className="text-sm amharic-text">{tab.title}</div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Content */}
        {activeTab === 'strategies' && (
          <div className="space-y-8">
            {strategies.map((strategy, index) => (
              <div key={index} className="card-gradient p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${strategy.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 amharic-text">{strategy.title}</h3>
                    <p className="text-gray-700 mb-4 amharic-text">{strategy.description}</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {strategy.tips.map((tip, tipIndex) => (
                        <div key={tipIndex} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 amharic-text">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tricks' && (
          <div className="space-y-8">
            {tricks.map((trick, index) => (
              <div key={index} className="card-gradient p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${trick.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Lightbulb className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 amharic-text">{trick.title}</h3>
                    <p className="text-gray-700 amharic-text">{trick.description}</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {trick.methods.map((method, methodIndex) => (
                    <div key={methodIndex} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <ArrowRight className="w-4 h-4 text-emerald-600" />
                        <span className="amharic-text">{method.name}</span>
                      </h4>
                      <div className="space-y-2">
                        {method.steps.map((step, stepIndex) => (
                          <div key={stepIndex} className="flex items-start gap-2">
                            <span className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {stepIndex + 1}
                            </span>
                            <span className="text-gray-700 amharic-text">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'practice' && (
          <div className="grid md:grid-cols-3 gap-6">
            {practiceAdvice.map((advice, index) => {
              const Icon = advice.icon
              return (
                <div key={index} className="card-gradient p-6">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 amharic-text">{advice.title}</h3>
                  </div>
                  <div className="space-y-3">
                    {advice.tips.map((tip, tipIndex) => (
                      <div key={tipIndex} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 amharic-text">{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 card-gradient p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 amharic-text">ለመማር ዝግጁ ነዎት?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/tables" className="btn-primary flex items-center justify-center gap-2">
              <BookOpen className="w-5 h-5" />
              <span className="amharic-text">ጠረጴዛዎችን መማር ይጀምሩ</span>
            </a>
            <a href="/tests" className="bg-white text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl border border-gray-200 flex items-center justify-center gap-2">
              <Target className="w-5 h-5" />
              <span className="amharic-text">ራስዎን ይፈትሹ</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tips