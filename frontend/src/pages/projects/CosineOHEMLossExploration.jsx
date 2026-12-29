export default function CosineOHEMLossExploration() {
  const tools = [
    'Deep Learning',
    'PyTorch',
    'Computer Vision',
    'ResNet18',
    'Online Hard Example Mining',
    'Cosine Loss',
    'Statistical Analysis',
  ];

  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Page Header */}
      <div className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Deep Learning · Computer Vision
        </span>

        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5 max-w-4xl">
          On Optimizing Confidence Levels for Small Datasets
        </h1>
      </div>

      {/* Two-Column Project Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">

        {/* Left Column */}
        <div className="space-y-16">

          {/* Project Overview */}
          <div>
            <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
              Project Overview
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Deep learning models trained on limited datasets can
              struggle to generalize to unseen examples, often
              producing overly confident predictions. Online Hard
              Example Mining (OHEM) addresses challenging training
              examples by prioritizing samples with higher losses,
              but emphasizing difficult examples does not necessarily
              improve model calibration or generalization.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              This project investigated whether incorporating cosine
              loss into OHEM could influence model confidence and
              improve generalization on small datasets. By modifying
              how difficult examples are identified during training,
              the approach explored an alternative to conventional
              cross-entropy-based OHEM.
            </p>

            <p className="text-gray-600 leading-8">
              Experiments used a modified ResNet18 architecture
              and evaluated the proposed loss formulation on the
              CheXpert and Oxford Flowers image datasets.
            </p>
          </div>

          {/* Methodology */}
          <div>
            <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
              Methodology
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Conventional OHEM prioritizes training samples
              according to their cross-entropy loss. This project
              introduced a cosine-based component into the
              hard-example selection process to investigate whether
              accounting for the alignment between predicted and
              target class distributions could influence learning.
            </p>

            <p className="text-gray-600 leading-8">
              Different cosine-loss weights were evaluated to examine
              how the combined objective influenced training behavior.
              Experiments compared conventional OHEM with modified
              formulations, including subtracting cosine loss from
              cross-entropy, while monitoring training and testing
              accuracy.
            </p>
          </div>

          {/* Results */}
          <div>
            <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
              Results
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Experiments revealed that the way cosine
              loss was incorporated into OHEM influenced model
              learning behavior. In particular, subtracting the
              cosine component from cross-entropy produced a
              stronger relationship between training and testing
              accuracy than the alternative formulation.
            </p>

            <p className="text-gray-600 leading-8">
              These findings suggest that carefully adjusting the
              loss formulation may help mitigate overconfidence
              and improve generalization on limited datasets.
              While further validation is needed, the experiments
              highlight a promising direction for refining
              hard-example mining strategies.
            </p>
          </div>

          {/* Repository */}
          

        </div>

        {/* Right Column: Figures */}
        <div className="space-y-10">

          {/* Loss Function */}
          <figure className="bg-white border border-gray-200 rounded-xl p-5">
            <img
              src="/images/Download loss formulation.png"
              alt="Mathematical formulation of the proposed cosine-based OHEM loss"
              className="w-full h-auto object-contain"
            />

            <figcaption className="text-sm text-slate-500 text-center mt-4">
              Proposed cosine-based hard-example mining formulation
            </figcaption>
          </figure>

          {/* Follow-Up Accuracy Comparison */}
          <figure className="bg-white border border-gray-200 rounded-xl p-5 mt-80">
            <img
              src="/images/cosine-ohem-followup-accuracy.png"
              alt="Training and testing accuracy over 15 epochs comparing different cosine OHEM loss formulations"
              className="w-full h-auto object-contain"
              loading="lazy"
            />

            <figcaption className="text-sm text-slate-500 text-center mt-4">
              Experiment comparing training and testing
              accuracy across cosine-loss formulations
            </figcaption>
          </figure>

        </div>

      </section>

      {/* Tools & Technologies */}
      <section className="max-w-5xl">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-5">
          Tools & Technologies
        </h2>

        <div className="flex flex-wrap gap-3">
          {tools.map((tool) => (
            <span
              key={tool}
              className="px-4 py-2 text-sm font-medium text-[#202c3c] bg-gray-100 rounded-lg border border-gray-200 hover:bg-[#202c3c] hover:text-white hover:border-[#202c3c] transition-all duration-300"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

    </main>
  );
}