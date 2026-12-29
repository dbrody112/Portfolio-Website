export default function PrinceWilliamCounty() {
  const tools = [
    'Python',
    'Jupyter Notebook',
    'Tableau',
    'Microsoft Excel',
    'MATLAB',
    'Agile Methodology',
  ];

  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Page Header */}
      <div className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Professional Experience
        </span>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5">
          Prince William County Service Authority
        </h1>
      </div>

      {/* Employment History */}
      <section className="max-w-5xl mb-20">

        <div className="grid grid-cols-[120px_24px_1fr] gap-5">

          {/* Dates */}
          <div className="text-right pt-1">
            <p className="text-sm font-semibold text-[#202c3c]">
              07/2020 - 09/2020
            </p>
          </div>

          {/* Timeline */}
          <div className="flex justify-center relative">
            <div className="w-3 h-3 rounded-full bg-[#202c3c] mt-2 z-10" />
          </div>

          {/* Position Details */}
          <div>
            <h3 className="text-xl font-semibold text-[#202c3c]">
              Engineering Consultant Intern
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Data Science · Statistical Modeling · Project Management
            </p>

            {/* Key Contributions */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
                Key Contributions
              </h4>

              <ul className="space-y-5 text-gray-600 leading-7 list-disc pl-5">
                <li>
                  Decreased wastewater treatment costs by identifying key
                  predictors of Enhanced Biological Phosphorus Removal (EBPR)
                  performance, helping eliminate low-value process steps while
                  maintaining treatment efficiency.
                </li>

                <li>
                  Improved wastewater plant efficiency by developing a
                  statistical model linking rainfall, waste flow, and water
                  demand to help prevent system backups during heavy rainfall
                  events.
                </li>

                <li>
                  Boosted project efficiency by serving as project manager,
                  coordinating meetings and execution plans using Agile
                  methodology.
                </li>
              </ul>
            </div>

            {/* Tools & Technologies */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
                Tools & Technologies
              </h4>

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
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}