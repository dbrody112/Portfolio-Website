export default function DistributionBasedImputation() {
  const tools = [
    'Machine Learning',
    'Deep Learning',
    'Generative Adversarial Networks (GANs)',
    'Data Imputation',
    'Statistical Analysis',
    'Docker',
    'AWS',
    'Lambda',
    'S3',
    'Elastic Container Registry (ECR)',
  ];

  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Page Header */}
      <div className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Machine Learning · Healthcare Data Science
        </span>

        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5 max-w-4xl">
          Improving EHR Data Imputation
        </h1>
      </div>

      {/* Two-Column Project Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">

        {/* Left Column: Project Overview and Results */}
        <div className="space-y-16">

          {/* Project Overview */}
          <div>
            <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
              Project Overview
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Electronic Health Records (EHRs) contain valuable clinical
              information, but missing observations can significantly
              limit their usefulness for machine learning and predictive
              modeling. In a study examining 52 laboratory parameters
              across 1,292 patients,{' '}
              <a
                href="https://doi.org/10.3233/SHTI260863"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#202c3c] underline"
              >
                Wendt et al. (2026)
              </a>{' '}
              reported missingness rates ranging from 16.22% to 99.97%,
              highlighting the substantial incompleteness that can
              characterize clinical datasets.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              Traditional imputation methods, such as median imputation,
              are computationally efficient but can distort feature
              distributions and underestimate variability. More
              sophisticated approaches, including Generative Adversarial
              Imputation Networks (GAIN), can capture complex
              relationships within the data, but their effectiveness
              may vary across datasets and feature distributions.
            </p>

            <p className="text-gray-600 leading-8">
              This project investigates whether statistical distributions
              can guide the selection of imputation methods. Using the
              Anderson-Darling test to identify similarities between reference and target
              feature distributions, a framework was developed to select
              between GAIN and median imputation on a feature-by-feature
              basis.
            </p>
          </div>

          {/* Results */}
          <div>
            <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
              Results
            </h2>

            <p className="text-gray-600 leading-8 mb-7">
              The framework was evaluated using the Messidor and Credit
              Card datasets from the UCI Machine Learning Repository.
              Experiments examined both transfer directions under three
              MAR/MNAR-inspired missingness configurations, each with
              approximately 80% missing data.
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-7">

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                <p className="text-3xl font-semibold text-[#202c3c]">
                  6 of 6
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  Configurations Without the Lowest AUROC
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                <p className="text-3xl font-semibold text-[#202c3c]">
                  2 of 6
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  Configurations With the Highest AUROC
                </p>
              </div>

            </div>

            <p className="text-gray-600 leading-8 mb-5">
              The distribution-based combination method maintained
              competitive downstream predictive performance, achieving
              the highest AUROC in two configurations and never ranking
              last across all six.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              These findings are particularly promising given the limited
              complementarity between GAIN and median imputation,
              suggesting that more diverse candidate methods and a larger corpus could
              provide greater opportunities for improvement.
              
            </p>

            <p className="text-gray-600 leading-8">
              **Results were obtained using benchmark datasets rather
              than clinical EHR data.
            </p>
          </div>

        </div>

        {/* Right Column: Workflow and AUROC Figures */}
        <div className="space-y-10">

          {/* Workflow Diagram */}
          <div className="flex justify-center items-center">
            <img
              src="/images/Distribution-based imputation workflow.png"
              alt="Workflow illustrating distribution-based selection between GAIN and median imputation"
              className="w-full max-w-xl object-contain rounded-xl"
            />
          </div>

          {/* AUROC Figure 1 */}
          <figure className="bg-white border border-gray-200 rounded-xl p-4">
            <img
              src="/images/auroc_Credit_Card_to_Messidor.png"
              alt="AUROC comparison of Combination, GAIN, and median imputation when transferring from Credit Card to Messidor"
              className="w-full h-auto object-contain"
              loading="lazy"
            />

            <figcaption className="text-sm text-slate-500 text-center mt-3">
              Credit Card → Messidor
            </figcaption>
          </figure>

          {/* AUROC Figure 2 */}
          <figure className="bg-white border border-gray-200 rounded-xl p-4">
            <img
              src="/images/auroc_Messidor_to_Credit_Card.png"
              alt="AUROC comparison of Combination, GAIN, and median imputation when transferring from Messidor to Credit Card"
              className="w-full h-auto object-contain"
              loading="lazy"
            />

            <figcaption className="text-sm text-slate-500 text-center mt-3">
              Messidor → Credit Card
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