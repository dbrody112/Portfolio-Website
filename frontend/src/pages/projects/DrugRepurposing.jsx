
export default function DrugRepurposing() {
  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Agentic Drug Repurposing Orchestrator
        </h1>

        <p className="text-gray-500 text-lg leading-8 max-w-4xl">
          A multi-agent AI system for identifying and evaluating potential
          drug repurposing candidates through scientific literature analysis,
          safety assessment, and iterative ranking refinement.
        </p>
      </div>

      {/* Workflow Diagram */}
      <div className="mb-16">
        <img
          src="/images/agentic_ai_course_2.png"
          alt="Multi-agent drug repurposing workflow"
          className="w-full max-w-4xl h-auto rounded-xl"
        />
      </div>

      {/* Project Information */}
      <div className="max-w-5xl space-y-12">
        <section>
  <h2 className="text-2xl font-semibold text-slate-800 mb-4">
    Multi-Agent Architecture
  </h2>
  <p className="text-gray-600 leading-8">
    A central orchestrator coordinates a multi-agent workflow for identifying
    and evaluating potential drug repurposing candidates for a specified
    biological target and disease. The Action Planning Agent generates the
    workflow, while the Routing Agent selects candidate-specific literature
    and safety evaluation strategies. The Data Mining Agent retrieves
    potential compounds, and the Literature and Safety Agents enrich them
    with scientific evidence and potential safety concerns. The Evaluation
    Agent then scores and ranks candidates based on target relevance,
    literature support, clinical development, and safety considerations.
  </p>
</section>

<section>
  <h2 className="text-2xl font-semibold text-slate-800 mb-4">
    Evaluator-Optimizer
  </h2>
  <p className="text-gray-600 leading-8">
    Candidate rankings undergo an iterative critique to assess evidence
    quality, score consistency, and overall ranking quality. When
    substantive issues are identified, the Evaluation Agent recommends
    adjustments and refines the rankings. The orchestrator coordinates
    this feedback loop until the rankings are approved or the iteration
    limit is reached.
  </p>
</section>

<section>
  <h2 className="text-2xl font-semibold text-slate-800 mb-4">
    Outputs
  </h2>
  <p className="text-gray-600 leading-8">
    The workflow produces ranked drug repurposing candidates, a validation
    roadmap, and a ranking history tracking iterative refinements. An
    accompanying audit log records workflow execution, agent routing
    decisions, and model usage.
  </p>
</section>

        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Technologies
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              "Python",
              "Large Language Models",
              "Agentic",
              "Multi-Agent Systems",
              "Drug Repurposing",
              "Pharmacovigilance",
              "Data Mining",
            ].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

         <p className="text-sm text-gray-400 leading-6">
          Disclaimer: Research prototype. Computational rankings are intended to
          support further investigation and do not establish clinical
          efficacy or safety.
        </p>
      </div>
    </main>
  );
}
