import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Calculator, Home, BookOpen, Trophy, Menu, X } from 'lucide-react'
import { useState } from 'react'

const Layout = ({ children }) => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigationItems = [
    {
      title: "ዋና ገጽ",
      url: "/home",
      icon: Home,
    },
    {
      title: "ጠረጴዛዎች",
      url: "/tables",
      icon: Calculator,
    },
    {
      title: "ፈተናዎች",
      url: "/tests",
      icon: Trophy,
    },
    {
      title: "የመማሪያ ምክሮች",
      url: "/tips",
      icon: BookOpen,
    }
  ]

  const isActive = (path) => {
    return location.pathname === path || (path === '/home' && location.pathname === '/')
  }

  return (
    <div className="min-h-screen hero-gradient" dir="rtl">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-lg flex items-center justify-center">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900 amharic-text">የማባዛት ጠረጴዛዎች</h1>
                <p className="text-sm text-gray-600 amharic-text">የማባዛት ጠረጴዛዎች</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.url}
                    to={item.url}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive(item.url)
                        ? 'bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <div className="text-center amharic-text">
                      <div className="text-sm font-medium">{item.title}</div>
                    </div>
                  </Link>
                )
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.url}
                    to={item.url}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive(item.url)
                        ? 'bg-gradient-to-r from-emerald-500 to-sky-500 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <div className="text-center amharic-text">
                      <div className="font-medium">{item.title}</div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-lg flex items-center justify-center">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 amharic-text">የማባዛት ጠረጴዛዎች</h3>
            </div>
            <p className="text-gray-600 mb-2 amharic-text">የማባዛት ጠረጴዛዎችን በይነተገናኝ እና አስደሳች መንገድ ይማሩ</p>
            <p className="text-gray-500 text-sm amharic-text">የማባዛት ጠረጴዛዎችን በአስደሳች መንገድ ይማሩ</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout