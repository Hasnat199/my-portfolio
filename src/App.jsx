import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects"; // এই লাইনটি যোগ করুন

function App() {
  return (
    <div className="font-sans antialiased text-gray-900">
      <Navbar />
      <Hero />
      <Projects /> {/* এই লাইনটি যোগ করুন */}
    </div>
  );
}

export default App;
