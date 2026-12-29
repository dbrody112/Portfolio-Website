
export default function AlarmTriage() {
  const tools = [
    'Python',
    'Machine Learning',
    'Deep Learning',
    'Embedded Systems',
    'ESP32',
    'Arduino',
    'FastAPI',
    'Android',
  ];

  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Page Header */}
      <div className="mb-16">
        <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-500">
          Healthcare AI · Wearable Technology
        </span>

        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-[#202c3c] mt-5 max-w-4xl">
          Intelligent Clinical Alarm Triage
        </h1>
      </div>

      {/* Project Overview and Results */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">

        {/* Left Column: Project Overview and Results */}
        <div className="space-y-16">

          {/* Project Overview */}
          <div>
            <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
              Project Overview
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Clinical alarm fatigue is a persistent challenge in intensive
              care environments. In one ICU study, approximately 90% of
              annotated ECG arrhythmia alarms were identified as false positives
              (
              <a
                href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4206416/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#202c3c] underline"
              >
                Drew et al., 2014
              </a>
              ). Frequent false and non-actionable alerts can contribute to
              desensitization, making it more difficult for clinicians to
              recognize events that require attention.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              This project explores a wearable sensing and machine learning
              approach to evaluating clinical alarm validity and prioritizing
              notifications according to their potential urgency.
            </p>

<p className="text-gray-600 leading-8">
  Conventional approaches have relied on manually widening alarm
  thresholds, potentially increasing the risk of missed critical events
  (<a
    href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9424650/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-[#202c3c] underline"
  >
    Chromik et al., 2022
  </a>;
  <a
    href="https://doi.org/10.1016/j.iccn.2023.103559"
    target="_blank"
    rel="noopener noreferrer"
    className="text-[#202c3c] underline"
  >
    Sowan, 2024
  </a>). This project investigates how intelligent monitoring
  systems can distinguish meaningful events from misleading alerts
  without compromising sensitivity to urgent conditions. The result is
  a functional research prototype, not yet a clinically validated
  medical device.
</p>
          </div>

          {/* Results */}
          <div>
            <h2 className="text-2xl font-semibold text-[#202c3c] mb-6">
              Results
            </h2>

            <p className="text-gray-600 leading-8 mb-6">
  The prototype demonstrated the feasibility of combining
  preliminary signal validation with machine learning to
  distinguish between different levels of alarm validity
  and urgency. Model performance was evaluated using a
  simulated dataset.
</p>

{/* Evaluation Metrics */}
<div className="grid grid-cols-2 gap-4 mb-7">
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
    <p className="text-3xl font-semibold text-[#202c3c]">
      100%
    </p>
    <p className="text-sm text-slate-500 mt-2">
      Urgent Recall
    </p>
  </div>

  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
    <p className="text-3xl font-semibold text-[#202c3c]">
      96.4%
    </p>
    <p className="text-sm text-slate-500 mt-2">
      Urgent Precision
    </p>
  </div>
</div>

<p className="text-gray-600 leading-8">
  The confusion matrix demonstrates strong classification performance
  across all four categories, particularly for urgent events, which
  were all correctly identified. Misclassifications were concentrated
  among normal, false-positive, and non-urgent events, which share the
  same non-urgent response priority. This conservative approach
  prioritizes identifying urgent cases while limiting unnecessary
  escalations. Notably, these results were achieved with a functional
  multi-sensor wearable prototype built at a hardware cost of just
  $44, excluding soldering equipment.
</p>

          </div>

        </div>

        {/* Right Column: Corresponding Images */}
        <div className="space-y-16">

          {/* Overview Image */}
          <div className="flex justify-center items-center mt-30">
            <img
              src="/images/wearable_screenshot.png"
              alt="Clinical alarm triage wearable prototype"
              className="w-full max-w-xl object-contain rounded-xl"
            />
          </div>

          {/* Results Image */}
          <div className="flex justify-center items-center mt-75">
            <img
              src="/images/urgent_probability_confusion_matrix_cropped.PNG"
              alt="Confusion matrix from clinical alarm triage model evaluation"
              className="w-full max-w-xl object-contain rounded-xl"
            />
          </div>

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
