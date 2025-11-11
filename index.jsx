import { useState } from "react";

export default function App() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="font-sans">
      {/* 🔹 Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white/30 backdrop-blur-lg shadow-md fixed w-full top-0 z-50 rounded-b-2xl">
        <h1 className="text-2xl font-bold text-purple-700 drop-shadow">
          🎓 Student Guidance
        </h1>
        <div className="space-x-6 font-semibold text-gray-800">
          <a href="#hero" className="hover:text-purple-500">Home</a>
          <a href="#flow" className="hover:text-purple-500">How It Works</a>
          <a href="#auth" className="hover:text-purple-500">Sign In</a>
        </div>
      </nav>

      {/* 🔹 Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-purple-700 via-blue-600 to-indigo-700 text-white relative"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1')] opacity-30 bg-cover bg-center"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg animate-pulse">
            Unlock Your Career Path 🚀
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            AI-powered student guidance with assessments, mentorship and college discovery.
          </p>
          <a
            href="#auth"
            className="mt-8 inline-block px-8 py-3 bg-yellow-400 text-purple-900 font-semibold rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* 🔹 Flow Chart Section */}
      <section id="flow" className="py-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-12">How It Works</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-5xl mx-auto">
          <div className="glass-card p-6 w-72 hover:scale-105 transition">
            <img src="https://img.icons8.com/color/96/000000/test-passed.png" alt="Assessment"/>
            <h3 className="text-xl font-semibold text-purple-700 mt-4">1. Assessment</h3>
            <p>Discover your strengths and passions.</p>
          </div>
          <div className="glass-card p-6 w-72 hover:scale-105 transition">
            <img src="https://img.icons8.com/color/96/000000/goal--v1.png" alt="Guidance"/>
            <h3 className="text-xl font-semibold text-purple-700 mt-4">2. Guidance</h3>
            <p>Map your path to the right opportunities.</p>
          </div>
          <div className="glass-card p-6 w-72 hover:scale-105 transition">
            <img src="https://img.icons8.com/color/96/000000/university.png" alt="College"/>
            <h3 className="text-xl font-semibold text-purple-700 mt-4">3. College Finder</h3>
            <p>Explore institutions that fit your goals.</p>
          </div>
        </div>
      </section>

      {/* 🔹 Auth Section */}
      <section
        id="auth"
        className="py-20 min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex justify-center items-center"
      >
        <div className="glass-card w-full max-w-md p-8 animate-fadeIn">
          <h2 className="text-2xl font-bold text-white text-center mb-6">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h2>
          <form className="flex flex-col space-y-4">
            {isSignUp && (
              <input
                type="text"
                placeholder="Full Name"
                className="p-3 rounded-xl focus:ring-2 focus:ring-yellow-400 text-gray-800"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              className="p-3 rounded-xl focus:ring-2 focus:ring-yellow-400 text-gray-800"
            />
            <input
              type="password"
              placeholder="Password"
              className="p-3 rounded-xl focus:ring-2 focus:ring-yellow-400 text-gray-800"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 font-bold text-purple-900 hover:scale-105 transition-transform"
            >
              {isSignUp ? "Register" : "Login"}
            </button>
          </form>
          <p className="text-center mt-4 text-white">
            {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="font-bold underline hover:text-yellow-300 transition"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </section>
    </div>
  );
}

