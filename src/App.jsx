import { useMemo, useRef, useState } from "react";

export default function MichelottiEvaluationApp() {
  const criteria = [
    {
      id: "C1.1",
      dimension: "History",
      name: "Building Retention Rate",
      type: "quantitative",
      unit: "%",
      value: 78,
      evidence: "Comparison between existing and proposed plans shows most key structures are retained.",
      explanation: "A high proportion of the existing built fabric is preserved.",
      uncertainty: "Low",
    },
    {
      id: "C1.2",
      dimension: "History",
      name: "Site History",
      type: "qualitative",
      unit: "/5",
      value: 4,
      evidence: "The proposal references the former zoo identity and preserves historical traces.",
      explanation: "Historical memory is acknowledged and integrated into the new design.",
      uncertainty: "Medium",
    },
    {
      id: "C2.1",
      dimension: "Environment",
      name: "Green Space and Permeable Surface",
      type: "quantitative",
      unit: "㎡",
      value: 12450,
      evidence: "Large green surfaces and permeable zones are distributed across the riverfront area.",
      explanation: "The proposal improves ecological performance through green and permeable surfaces.",
      uncertainty: "Medium",
    },
    {
      id: "C2.2",
      dimension: "Environment",
      name: "Slow Mobility",
      type: "quantitative",
      unit: "m",
      value: 980,
      evidence: "Continuous pedestrian and cycling paths are visible across the site.",
      explanation: "The proposal provides a connected slow-mobility network.",
      uncertainty: "Low",
    },
    {
      id: "C2.3",
      dimension: "Environment",
      name: "Number of Preserved Trees",
      type: "quantitative",
      unit: "trees",
      value: 46,
      evidence: "Existing trees are retained in several landscape areas.",
      explanation: "The design preserves a substantial part of the existing vegetation.",
      uncertainty: "Medium",
    },
    {
      id: "C3.1",
      dimension: "Social",
      name: "Public Social Space",
      type: "quantitative",
      unit: "㎡",
      value: 3100,
      evidence: "Open plazas, gathering zones, and shared spaces are distributed across the project.",
      explanation: "The proposal creates several public areas for social interaction.",
      uncertainty: "Low",
    },
    {
      id: "C3.2",
      dimension: "Social",
      name: "Commercial and Service Space",
      type: "quantitative",
      unit: "㎡",
      value: 1850,
      evidence: "Commercial and service-related functions are included near the main access points.",
      explanation: "These spaces support activity and usability of the site.",
      uncertainty: "Medium",
    },
    {
      id: "C3.3",
      dimension: "Social",
      name: "Cultural and Educational Space",
      type: "quantitative",
      unit: "㎡",
      value: 2200,
      evidence: "Library, workshop, and educational functions are clearly indicated.",
      explanation: "The proposal strengthens the cultural and educational character of the site.",
      uncertainty: "Low",
    },
    {
      id: "C4.1",
      dimension: "Economic",
      name: "Revenue / Profit Income",
      type: "quantitative",
      unit: "€",
      value: 120000,
      evidence: "Revenue-generating uses such as cafés and services are included.",
      explanation: "The project has a moderate capacity to generate income.",
      uncertainty: "Medium",
    },
    {
      id: "C4.2",
      dimension: "Economic",
      name: "Intervention Cost",
      type: "quantitative",
      unit: "€",
      value: 850000,
      evidence: "The proposal includes new construction, retrofit, and landscape works.",
      explanation: "The intervention cost is relatively high compared to simpler schemes.",
      uncertainty: "Medium",
    },
    {
      id: "C5.1",
      dimension: "Urban",
      name: "Landscape Improvement",
      type: "qualitative",
      unit: "/5",
      value: 4,
      evidence: "Landscape continuity and riverfront quality are improved.",
      explanation: "The proposal creates a clearer and higher-quality open-space system.",
      uncertainty: "Medium",
    },
    {
      id: "C5.2",
      dimension: "Urban",
      name: "Functional Mix",
      type: "qualitative",
      unit: "/5",
      value: 5,
      evidence: "Cultural, social, ecological, and service functions are combined.",
      explanation: "The proposal achieves a strong mix of complementary uses.",
      uncertainty: "Low",
    },
    {
      id: "C5.3",
      dimension: "Urban",
      name: "Accessibility",
      type: "quantitative",
      unit: "m",
      value: 760,
      evidence: "Multiple access routes and internal connections are visible.",
      explanation: "The project improves the site’s accessibility and internal connectivity.",
      uncertainty: "Medium",
    },
  ];

  const agents = [
    { name: "Regulator", focus: "Heritage & legal constraints", score: 82 },
    { name: "Public", focus: "Openness & public value", score: 88 },
    { name: "Developer", focus: "Feasibility & operation", score: 74 },
  ];

  const uploads = [
    "Masterplan",
    "Zoning / Program Diagram",
    "Circulation Diagram",
    "Landscape Diagram",
    "Text Description",
  ];

  const ranking = [
    { name: "Proposal A", score: 84, rank: 1 },
    { name: "Proposal B", score: 79, rank: 2 },
    { name: "Proposal C", score: 73, rank: 3 },
  ];

  const [uploadedFiles, setUploadedFiles] = useState({
    "Masterplan": null,
    "Zoning / Program Diagram": null,
    "Circulation Diagram": null,
    "Landscape Diagram": null,
    "Text Description": null,
  });
  const [evaluationStarted, setEvaluationStarted] = useState(false);
  const [activeCriterionId, setActiveCriterionId] = useState(criteria[0].id);
  const fileInputRefs = useRef({});

  const uploadedCount = Object.values(uploadedFiles).filter(Boolean).length;
  const canRunEvaluation = uploadedCount === uploads.length;
  const activeCriterion = useMemo(
    () => criteria.find((item) => item.id === activeCriterionId) ?? criteria[0],
    [activeCriterionId]
  );

  function handleFileChange(label, event) {
    const file = event.target.files?.[0] ?? null;
    setUploadedFiles((prev) => ({ ...prev, [label]: file }));
    setEvaluationStarted(false);
  }

  function handleStartEvaluation() {
    if (!canRunEvaluation) return;
    setEvaluationStarted(true);
    const section = document.getElementById("evaluation");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleResetUploads() {
    setUploadedFiles({
      "Masterplan": null,
      "Zoning / Program Diagram": null,
      "Circulation Diagram": null,
      "Landscape Diagram": null,
      "Text Description": null,
    });
    setEvaluationStarted(false);
    setActiveCriterionId(criteria[0].id);
    Object.values(fileInputRefs.current).forEach((input) => {
      if (input) input.value = "";
    });
    const section = document.getElementById("upload");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Adaptive Reuse of Modern Architectural Heritage</h1>
            <p className="text-sm text-neutral-500">Parco Michelotti Adaptive Reuse Assessment</p>
          </div>
          <nav className="hidden gap-2 md:flex">
            {["Upload", "Evaluation", "Agents", "Results"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-full px-4 py-2 text-sm text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8">
        <section className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-3 inline-flex rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-neutral-600">
                Research Prototype
              </p>
              <h2 className="text-3xl font-semibold tracking-tight">A lightweight prototype for criteria-based architectural evaluation</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600">
                Upload project materials, review criterion-based AI outputs, compare stakeholder perspectives,
                and visualize final rankings through an academic-style interface.
              </p>
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                Frontend prototype only. This version demonstrates interface and workflow. AI evaluation and backend logic are not yet connected.
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#upload" className="rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition hover:opacity-90">
                  Go to Upload
                </a>
                <a href="#results" className="rounded-2xl border border-neutral-300 px-5 py-3 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100">
                  View Results
                </a>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard label="Criteria" value="13" note="Structured evaluation dimensions" />
              <StatCard label="Agents" value="3" note="Stakeholder-based weighting" />
              <StatCard label="Prototype" value="4 Pages" note="Upload, evaluate, compare, rank" />
              <StatCard label="Method" value="AI + AHP" note="Interpretable workflow" />
            </div>
          </div>
        </section>

        <section id="upload" className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-neutral-500">01 · Upload</p>
            <h3 className="mt-2 text-2xl font-semibold">Project materials</h3>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Standardized project inputs help ensure consistency across proposals.
            </p>
            <div className="mt-4 rounded-2xl bg-neutral-50 p-4 text-sm text-neutral-600">
              Uploaded files: <span className="font-semibold text-neutral-900">{uploadedCount}/{uploads.length}</span>
            </div>
            <div className="mt-6 space-y-3">
              {uploads.map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-4">
                  <div>
                    <p className="font-medium">{item}</p>
                    <p className="text-sm text-neutral-500">
                      {uploadedFiles[item] ? uploadedFiles[item].name : "Upload PDF, image, or text file"}
                    </p>
                  </div>
                  <>
                    <input
                      ref={(el) => (fileInputRefs.current[item] = el)}
                      type="file"
                      className="hidden"
                      onChange={(event) => handleFileChange(item, event)}
                    />
                    <button
                      onClick={() => fileInputRefs.current[item]?.click()}
                      className="rounded-xl border border-neutral-300 px-3 py-2 text-sm text-neutral-700 hover:bg-white"
                    >
                      {uploadedFiles[item] ? "Replace" : "Select file"}
                    </button>
                  </>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleStartEvaluation}
                disabled={!canRunEvaluation}
                className={`w-full rounded-2xl px-5 py-3 text-sm font-medium transition ${
                  canRunEvaluation
                    ? "bg-neutral-900 text-white hover:opacity-90"
                    : "cursor-not-allowed bg-neutral-200 text-neutral-500"
                }`}
              >
                {canRunEvaluation ? "Start Evaluation" : "Upload all files to continue"}
              </button>
              <button
                onClick={handleResetUploads}
                className="w-full rounded-2xl border border-neutral-300 bg-white px-5 py-3 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100"
              >
                Reset Uploads
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-neutral-500">Input Preview</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {uploads.slice(0, 4).map((item) => (
                <PreviewCard key={item} title={item} fileName={uploadedFiles[item]?.name} />
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-neutral-900 px-4 py-4 text-white">
              <p className="text-sm text-neutral-300">System Action</p>
              <p className="mt-1 text-base font-medium">
                {evaluationStarted ? "Evaluation completed. Review the criteria below." : "Run AI-assisted criterion evaluation"}
              </p>
            </div>
          </div>
        </section>

        <section id="evaluation" className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-neutral-500">02 · Evaluation</p>
            <h3 className="mt-2 text-2xl font-semibold">Criteria list</h3>
            <div className="mt-6 space-y-3">
              {criteria.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveCriterionId(item.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    activeCriterionId === item.id
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-200 hover:bg-neutral-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`text-sm ${activeCriterionId === item.id ? "text-neutral-300" : "text-neutral-500"}`}>
                        {item.id} · {item.dimension}
                      </p>
                      <p className="font-medium">{item.name}</p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        activeCriterionId === item.id ? "bg-white text-neutral-900" : "bg-neutral-900 text-white"
                      }`}
                    >
                      {item.value}
                      {item.unit}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-neutral-500">Criterion Details</p>
            {!evaluationStarted ? (
              <div className="mt-5 flex min-h-[420px] items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center">
                <div>
                  <p className="text-lg font-semibold">No evaluation yet</p>
                  <p className="mt-2 max-w-md text-sm leading-6 text-neutral-600">
                    Upload all required files and click <span className="font-medium">Start Evaluation</span> to display criterion-based results.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-neutral-200 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-neutral-500">{activeCriterion.id} · {activeCriterion.dimension}</p>
                    <h4 className="text-lg font-semibold">{activeCriterion.name}</h4>
                  </div>
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-medium text-neutral-700">
                    Uncertainty: {activeCriterion.uncertainty}
                  </span>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  <InfoBlock label="Value" value={`${activeCriterion.value}${activeCriterion.unit}`} />
                  <InfoBlock label="Evidence" value={activeCriterion.evidence} />
                  <InfoBlock label="Explanation" value={activeCriterion.explanation} />
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="agents" className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-neutral-500">03 · Agent Comparison</p>
          <h3 className="mt-2 text-2xl font-semibold">Stakeholder perspectives</h3>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {agents.map((agent) => (
              <div key={agent.name} className="rounded-2xl border border-neutral-200 p-5">
                <p className="text-sm text-neutral-500">Agent</p>
                <h4 className="mt-1 text-xl font-semibold">{agent.name}</h4>
                <p className="mt-2 text-sm text-neutral-600">{agent.focus}</p>
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Score</span>
                    <span className="font-medium">{agent.score}/100</span>
                  </div>
                  <div className="h-3 rounded-full bg-neutral-100">
                    <div className="h-3 rounded-full bg-neutral-900" style={{ width: `${agent.score}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-8">
            <p className="text-sm text-neutral-500">Chart Area</p>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {agents.map((a) => (
                <div key={a.name} className="flex flex-col items-center justify-end gap-3 rounded-2xl bg-white p-4">
                  <div className="flex h-44 items-end">
                    <div className="w-16 rounded-t-2xl bg-neutral-900" style={{ height: `${a.score * 1.2}px` }} />
                  </div>
                  <div className="text-center">
                    <p className="font-medium">{a.name}</p>
                    <p className="text-sm text-neutral-500">{a.score}/100</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="results" className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-neutral-500">04 · Final Results</p>
            <div className="mt-3 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
              Demo data are currently used for interface testing and presentation.
            </div>
            <h3 className="mt-2 text-2xl font-semibold">Proposal ranking</h3>
            <div className="mt-6 space-y-4">
              {ranking.map((item) => (
                <div key={item.name} className="rounded-2xl border border-neutral-200 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-sm font-semibold text-white">
                        {item.rank}
                      </div>
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-neutral-500">Overall averaged ranking</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold">{item.score}</p>
                      <p className="text-sm text-neutral-500">/100</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-neutral-500">Improvement Suggestions</p>
            <div className="mt-5 space-y-4">
              <SuggestionCard title="Strength" text="Strong functional diversity and coherent landscape structure." />
              <SuggestionCard title="Weakness" text="Historical evidence and preservation strategy need clearer visual support." />
              <SuggestionCard title="Recommendation" text="Add clearer heritage mapping, retention diagrams, and public-accessibility evidence." />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ label, value, note }) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-5">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-2 text-sm leading-6 text-neutral-600">{note}</p>
    </div>
  );
}

function PreviewCard({ title, fileName }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
      <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-white text-sm text-neutral-400">
        {fileName ? "File uploaded" : `${title} Preview`}
      </div>
      <p className="mt-3 font-medium">{title}</p>
      <p className="mt-1 text-sm text-neutral-500 truncate">{fileName ?? "No file selected"}</p>
    </div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="rounded-2xl bg-neutral-50 p-4">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="mt-2 text-sm leading-6 text-neutral-700">{value}</p>
    </div>
  );
}

function SuggestionCard({ title, text }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-4">
      <p className="text-sm text-neutral-500">{title}</p>
      <p className="mt-2 text-sm leading-6 text-neutral-700">{text}</p>
    </div>
  );
}
