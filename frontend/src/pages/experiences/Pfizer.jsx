export default function Pfizer() {
  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Header */}
      <div className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Professional Experience
        </span>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5">
          Pfizer
        </h1>
      </div>

      <section className="max-w-5xl mb-20">
  <h2 className="text-2xl font-semibold text-[#202c3c] mb-10">
    Employment History
  </h2>

  <div className="space-y-10">

    {/* Senior Associate */}
    <div className="grid grid-cols-[120px_24px_1fr] gap-5">

      <div className="text-right pt-1">
        <p className="text-sm font-semibold text-[#202c3c]">
          06/2022 - 10/2026
        </p>
      </div>

      <div className="flex justify-center">
        <div className="w-3 h-3 rounded-full bg-[#202c3c] mt-2" />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-[#202c3c]">
          Senior Associate, Machine Learning Engineer
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          AI · Machine Learning · Workflow Automation
        </p>

        <div className="mt-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Key Contributions
          </h4>

          <ul className="space-y-4 text-gray-600 leading-7 list-disc pl-5">
            <li>
              Reduced high-impact and regrettable turnover by developing a deep learning forecasting model that enabled early, targeted retention interventions. The solution outperformed the legacy system while generating interpretable, calibrated risk scores rather than binary predictions
            </li>

            <li>
              Enhanced equipment utilization and production planning by developing a deep learning model to predict Quality Assurance Reviews (QARs), enabling proactive mitigation of equipment outages that can remove manufacturing assets from service for 30+ days.
            </li>
            <li>
                Expanded generative AI capabilities by developing a method to generate images in artistic styles with limited training examples, overcoming challenges associated with sparse-reference datasets. 
            </li>
            <li>
                Improved auditor productivity by developing a collaborative, phone-based AI chatbot that leveraged prompt engineering to generate initial drafts from auditor notes.
            </li>
            <li>
                Reduced processing time from 5 hours to 10 seconds (99.94% reduction) by developing a web application that automated a manual portfolio team workflow.
            </li>
          </ul>
        </div>
      <div className="mt-8">
  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
    Tools
  </h4>

  <div className="flex flex-wrap gap-3">
    {[
      'Python',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Dataiku',
      'Jupyter Notebook',
      'Snowflake',
      'TypeScript',
      'Plotly',
      'LLMs',
      'REST APIs',
      'SQL',
      'FastAPI',
      'AWS',
      'Sagemaker'
    ].map((tool) => (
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

    {/* Machine Learning Associate */}
    <div className="grid grid-cols-[120px_24px_1fr] gap-5">

      <div className="text-right pt-1">
        <p className="text-sm font-semibold text-[#202c3c]">
          05/2021 - 09/2021
        </p>
      </div>

      <div className="flex justify-center">
        <div className="w-3 h-3 rounded-full bg-[#202c3c] mt-2" />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-[#202c3c]">
          Machine Learning Associate
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          Machine Learning · Data Science
        </p>

        <div className="mt-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Key Contributions
          </h4>

          <ul className="space-y-4 text-gray-600 leading-7 list-disc pl-5">
            <li>
              Lowered operational costs by developing a deep learning audit detection system that outperformed legacy approaches and became a foundational component of a $3M Pfizer initiative. 
            </li>
            <li>
              Improved drug targeting and commercial strategy by analyzing Non-Small Cell Lung Cancer (NSCLC) real-world data and identifying high-value patient segments through interactive analytics and visualization tools.
            </li>
          </ul>
        </div>
        <div className="mt-8">
  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
    Tools
  </h4>

  <div className="flex flex-wrap gap-3">
    {[
      'Python',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Jupyter Notebook',
      'REST APIs',
      'SQL Server',
      'SQLAlchemy',
      'AWS',
      'Plotly',
      'Toad for Oracle',
      'Tableau'
    ].map((tool) => (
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

  </div>
</section>
      

    </main>
  );
}