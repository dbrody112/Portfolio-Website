
export default function About() {
  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Page Heading */}
      <section className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Get to know me
        </span>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5">
          About Me
        </h1>
      </section>

      {/* Main About Content */}
      <section className="grid md:grid-cols-2 gap-16 items-start">

        {/* Introduction */}
        <div>
          <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
            My Background
          </h2>
          <p className="text-gray-600 leading-8 mb-5">
  I'm a data scientist focused on developing intelligent systems through
  research, experimentation, and applied machine learning. I enjoy working
  at the intersection of artificial intelligence, engineering, and
  problem-solving, with an emphasis on translating complex ideas into
  practical solutions.
</p>

<p className="text-gray-600 leading-8 mb-5">
  My technical interests include machine learning, deep learning,
  natural language processing, and agentic AI. I'm particularly interested
  in healthcare applications, where intelligent systems can help address
  challenging problems, improve decision-making, and create meaningful
  real-world impact.
</p>

<p className="text-gray-600 leading-8 mb-5">
  My approach combines analytical thinking with technical curiosity and
  a commitment to continuous learning. Through independent projects,
  professional experience, and research, I enjoy exploring new methods,
  challenging established approaches, and building solutions that extend
  beyond theoretical concepts.
</p>

<p className="text-gray-600 leading-8 mb-5">
  I hold a B.S. in Engineering from The Cooper Union and am pursuing
  an M.S. in Computer Science at Georgia Tech, where I am specializing
  in Computing Systems.
</p>

<p className="text-gray-600 leading-8 mb-5">
  Alongside my formal education, I continue to expand my technical
  background through specialized coursework and professional development
  programs, including training in agentic AI, LLMs, and deep learning
  through platforms such as Udacity, Udemy, and Coursera.
</p>
        </div>

        {/* Areas of Interest */}
        <div>
          <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
            Areas of Interest
          </h2>

          <div className="grid grid-cols-2 gap-4">
            {[
              "Artificial Intelligence",
              "Machine Learning",
              "Deep Learning",
              "Healthcare AI",
              "Natural Language Processing",
              "Wearable Technology",
              "Research & Development",
              "Intelligent Systems",
              "Signal Processing"
            ].map((item) => (
              <div
                key={item}
                className="border border-gray-200 rounded-lg p-5 text-sm font-medium text-[#202c3c] hover:border-[#202c3c] transition"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

      </section>

    </main>
  );
}
