# የማባዛት ጠረጴዛዎች - Multiplication Tables

An interactive Amharic multiplication tables learning application built with React and Vite.

## 🌟 Features

- **Interactive Learning**: Learn multiplication tables from 1 to 12 in Amharic
- **Amharic Numerals**: All numbers displayed using traditional Ge'ez numerals
- **Progress Tracking**: Track your learning progress for each table
- **Interactive Tests**: Take quizzes to test your knowledge
- **Learning Tips**: Get helpful tips and tricks for memorizing tables
- **Responsive Design**: Works on desktop and mobile devices
- **Beautiful UI**: Modern, gradient-based design with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/matayatable.git
cd matayatable
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📱 Usage

1. **Home Page**: Overview of all multiplication tables
2. **Tables**: Interactive learning for each multiplication table (1-12)
3. **Tests**: Take quizzes to test your knowledge with different difficulty levels
4. **Tips**: Learn helpful memorization techniques and patterns

## 🔢 Amharic Numerals

The application uses traditional Ge'ez numerals:
- ፩ (1), ፪ (2), ፫ (3), ፬ (4), ፭ (5), ፮ (6), ፯ (7), ፰ (8), ፱ (9), ፲ (10)
- ፲፩ (11), ፲፪ (12), ፳ (20), ፴ (30), ፵ (40), ፶ (50), ፷ (60), ፸ (70), ፹ (80), ፺ (90), ፩፻ (100)

## 🛠️ Technologies Used

- **React 18**: Frontend framework
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Lucide React**: Icon library
- **Noto Sans Ethiopic**: Font for Amharic text

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # Main layout component
│   └── TableTemplate.jsx   # Reusable table component
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── Tables.jsx          # Tables overview
│   ├── Table1.jsx-Table12.jsx # Individual table pages
│   ├── Tests.jsx           # Quiz functionality
│   └── Tips.jsx            # Learning tips
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🎨 Features in Detail

### Interactive Tables
- Click on equations to mark them as completed
- Visual progress tracking
- Audio pronunciation (planned feature)
- Print functionality

### Testing System
- Quick Test: 10 questions in 1 minute
- Medium Test: 20 questions in 3 minutes
- Advanced Test: 30 questions in 5 minutes
- Real-time scoring and feedback

### Learning Tips
- Pattern recognition techniques
- Finger counting methods
- Memory tricks for difficult tables
- Step-by-step learning approach

## 🌐 Localization

The application is fully localized in Amharic:
- All UI text in Amharic
- Traditional Ge'ez numerals
- Right-to-left text support where appropriate
- Cultural context for Ethiopian learners

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Ethiopian Ministry of Education for curriculum guidance
- Ge'ez script and numeral system preservation efforts
- Open source community for the amazing tools and libraries

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Made with ❤️ for Ethiopian students learning multiplication tables**