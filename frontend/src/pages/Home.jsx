
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-8">

      <section className="min-h-[85vh] grid grid-cols-1 md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] gap-x-8 gap-y-8 items-center py-16">

        {/* TOP LEFT: Branding and headline */}
        <div className="flex flex-col justify-center">
          <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500 mb-6">
            Artificial Intelligence · Machine Learning · Research
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[#202c3c] leading-tight">
            Building intelligent systems through research and innovation.
          </h1>
        </div>

        {/* TOP RIGHT: Portrait */}
        <div className="flex justify-center items-center">
          <img
            src="/images/stylized_profile_img_final.png"
            alt="Dan Brody framed by generative mathematical artwork"
            className="w-full max-w-[360px] object-contain"
          />
        </div>

        {/* BOTTOM: Introduction and buttons */}
        <div className="md:col-span-2 mt-4 md:mt-0">
          <p className="text-lg text-gray-500 max-w-3xl leading-relaxed">
            I'm Dan Brody, a data scientist focused on machine learning,
            artificial intelligence, and emerging technologies.
            I'm passionate about developing innovative solutions
            to complex problems.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              to="/projects"
              className="bg-[#202c3c] text-white px-7 py-3 rounded-md text-sm font-medium hover:bg-[#35465c] transition"
            >
              Explore Projects →
            </Link>

            <Link
              to="/about"
              className="border border-gray-300 text-[#202c3c] px-7 py-3 rounded-md text-sm font-medium hover:bg-gray-50 transition"
            >
              About Me
            </Link>
          </div>
        </div>

      </section>

    </main>
  );
}
