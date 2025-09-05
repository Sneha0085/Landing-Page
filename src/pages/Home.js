import React from 'react';


const Home = () => (
  <div className="flex flex-col items-center min-h-[80vh] w-full px-4 py-8 md:py-16 select-none">
    {/* Hero Section */}
    <section className="w-full flex flex-col items-center mb-12">
      <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 drop-shadow-lg animate-bounce mb-4 text-center">Welcome to Sneha's Website</h1>
        <p className="text-xl md:text-2xl text-yellow-700 mb-6 animate-fade-in text-center max-w-2xl">Explore, Connect, and Discover! This is your one-stop destination to know more about Sneha, get in touch, and see what's new.</p>
        <div className="flex gap-6 mt-2 animate-fade-in-up">
          <a href="/about" className="px-6 py-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white rounded shadow hover:opacity-90 transition text-lg">About</a>
          <a href="/contact" className="px-6 py-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white rounded shadow hover:opacity-90 transition text-lg">Contact</a>
          <a href="/login" className="px-6 py-2 bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-white rounded shadow hover:opacity-90 transition text-lg font-bold">Login</a>
        </div>
    </section>

    {/* About Preview */}
    <section className="w-full max-w-3xl bg-white/80 rounded-xl shadow-lg p-6 mb-10 flex flex-col md:flex-row items-center gap-6 border border-yellow-200">
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 mb-2">About Sneha</h2>
        <p className="text-yellow-700">A passionate developer, creator, and lifelong learner. Dive into the About page to know more about Sneha's journey, skills, and projects.</p>
      </div>
      <a href="/about" className="px-5 py-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white rounded shadow hover:opacity-90 transition font-semibold">Learn More</a>
    </section>

    {/* Contact Preview */}
    <section className="w-full max-w-3xl bg-white/80 rounded-xl shadow-lg p-6 mb-10 flex flex-col md:flex-row items-center gap-6 border border-yellow-200">
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 mb-2">Get in Touch</h2>
        <p className="text-yellow-700">Have questions, ideas, or just want to say hi? Head over to the Contact page and drop a message!</p>
      </div>
      <a href="/contact" className="px-5 py-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white rounded shadow hover:opacity-90 transition font-semibold">Contact</a>
    </section>

    {/* Call to Action */}
    <section className="w-full max-w-3xl flex flex-col items-center mt-8">
      <h3 className="text-lg text-yellow-700 mb-2">Ready to get started?</h3>
      <a href="/login" className="px-8 py-3 bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-white rounded-full shadow-lg hover:opacity-90 transition text-xl font-bold animate-fade-in-up">Login to your account</a>
    </section>
  </div>
);

export default Home;
