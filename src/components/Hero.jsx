const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gray-50 pt-20 text-center">
      <h2 className="text-xl text-blue-500 font-semibold mb-2">Hello, I'm</h2>
      <h1 className="text-6xl font-extrabold text-gray-900 mb-4">Hasnat Abdullah</h1>
      <p className="text-lg text-gray-600 max-w-lg">
        I am a passionate Frontend Developer. I love building modern and responsive websites using React and Tailwind CSS.
      </p>
      <button className="mt-8 px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition">
        View My Work
      </button>
    </section>
  );
};

export default Hero; // এই লাইনটি থাকা বাধ্যতামূলক
