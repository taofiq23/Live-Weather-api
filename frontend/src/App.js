import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Language translations
const translations = {
  bn: {
    title: "আবহাওয়া চেকার",
    placeholder: "শহরের নাম লিখুন",
    checkButton: "চেক কর",
    loading: "লোড হচ্ছে...",
    humidity: "আর্দ্রতা",
    wind: "বাতাস",
    voiceSearch: "ভয়েস সার্চ",
    listening: "শুনছি...",
    stopListening: "থামুন",
    languageSwitch: "ভাষা"
  },
  en: {
    title: "Weather Checker",
    placeholder: "Enter city name",
    checkButton: "Search",
    loading: "Loading...",
    humidity: "Humidity",
    wind: "Wind",
    voiceSearch: "Voice Search",
    listening: "Listening...",
    stopListening: "Stop",
    languageSwitch: "Language"
  },
  zh: {
    title: "天气查询",
    placeholder: "输入城市名称",
    checkButton: "查询",
    loading: "加载中...",
    humidity: "湿度",
    wind: "风速",
    voiceSearch: "语音搜索",
    listening: "正在聆听...",
    stopListening: "停止",
    languageSwitch: "语言"
  }
};

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("en");
  const [isListening, setIsListening] = useState(false);
  
  // Speech recognition setup
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;
  
  useEffect(() => {
    if (recognition) {
      recognition.continuous = false;
      
      // Set language based on selected UI language
      recognition.lang = language === "bn" ? "bn-BD" : 
                        language === "zh" ? "zh-CN" : "en-US";
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setCity(transcript);
        setIsListening(false);
      };
      
      recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };
    }
  }, [language]);
  
  const toggleListening = () => {
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  const t = translations[language];

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(`http://localhost:8000/weather?city=${city}`);
      if (!response.ok) throw new Error("City not found");

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const getVideoUrl = () => {
    if (!weather) return "/videos/taofiq.mp4";
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes("cloud")) return "/videos/cloudy.mp4";
    if (main.includes("rain")) return "/videos/rain.mp4";
    if (main.includes("snow")) return "/videos/snow.mp4";
    if (main.includes("clear")) return "/videos/sunny.mp4";
    return "/videos/default.mp4";
  };

  // Microphone icon as an HTML entity/emoji
  const MicIcon = () => (
    <span style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>🎤</span>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex items-center justify-center text-gray-900 dark:text-white"
    >
      {/* Background Video - removed blur-sm */}
      <video
        key={getVideoUrl()}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-[-1] brightness-90"
      >
        <source src={getVideoUrl()} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Weather Checker Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="bg-white/30 dark:bg-gray-900/30 backdrop-blur-xl p-6 rounded-2xl shadow-xl w-full max-w-md transition-all"
      >
        {/* Language Switch */}
        <div className="flex justify-end mb-2">
          <select 
            className="bg-white/50 rounded-lg text-sm p-1"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="bn">বাংলা</option>
            <option value="en">English</option>
            <option value="zh">中文</option>
          </select>
        </div>
        
        <h1 className="text-2xl font-bold mb-4 text-center text-blue-900 dark:text-blue-200">
          {t.title}
        </h1>

        {/* Animated Input and Buttons */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex gap-2 mb-2"
        >
          <input
            type="text"
            placeholder={t.placeholder}
            className="flex-1 p-2 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && fetchWeather()}
          />
          <motion.button
            onClick={fetchWeather}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            {t.checkButton}
          </motion.button>
        </motion.div>
        
        {/* Voice Search Button with Emoji Icon */}
        {recognition && (
          <motion.button
            onClick={toggleListening}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-full mb-4 p-2 rounded-xl flex items-center justify-center ${
              isListening ? "bg-red-500 hover:bg-red-600" : "bg-blue-400 hover:bg-blue-500"
            } text-white`}
          >
            <MicIcon />
            {isListening ? t.listening : t.voiceSearch}
          </motion.button>
        )}

        {loading && <p className="text-center">{t.loading}</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {/* Animated Weather Display */}
        {weather && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-lg text-center text-white"
          >
            <h2 className="text-xl font-semibold">
              {weather.name}, {weather.sys.country}
            </h2>
            <p className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</p>

            <div className="flex flex-col items-center gap-2">
              <motion.img
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
                className="w-20 h-20"
              />
              <p className="capitalize text-lg">{weather.weather[0].description}</p>
            </div>

            <p>{t.humidity}: {weather.main.humidity}%</p>
            <p>{t.wind}: {weather.wind.speed} m/s</p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default App;