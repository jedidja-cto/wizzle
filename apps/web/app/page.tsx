import { appConfig } from "@wizzle/config";
import { getAiRuntimeConfig } from "@wizzle/ai";
import { createPlaceholderChartData } from "@wizzle/utils";
import { getSyllabusCatalog } from "@wizzle/syllabus";
import { Panel } from "@wizzle/ui";

const chartPreview = createPlaceholderChartData();
const syllabus = getSyllabusCatalog();
const aiConfig = getAiRuntimeConfig();

export default function HomePage() {
  return (
    <main
      style={{
        padding: "48px 24px",
        display: "grid",
        gap: 24,
        maxWidth: 1120,
        margin: "0 auto"
      }}
    >
      <section>
        <p style={{ color: "#647067", marginBottom: 8 }}>Teacher + school platform</p>
        <h1 style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)", margin: 0 }}>{appConfig.name}</h1>
        <p style={{ maxWidth: 700, fontSize: "1.05rem", lineHeight: 1.7 }}>
          A clean starting point for the Wizzle web platform with shared packages,
          analytics-ready dependencies, and a single source of truth for environment-aware
          configuration.
        </p>
      </section>

      <section
        style={{
          display: "grid",
          gap: 16,
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))"
        }}
      >
        <Panel title="Platform surface">
          <p>Web app scaffolded with Next.js App Router and shared TypeScript packages.</p>
        </Panel>
        <Panel title="AI runtime">
          <p>
            Provider: {aiConfig.provider}
            <br />
            Model: {aiConfig.model}
          </p>
        </Panel>
        <Panel title="Syllabus seed">
          <p>
            Subjects loaded: {syllabus.subjects.length}
            <br />
            Levels: {syllabus.levels.join(", ")}
          </p>
        </Panel>
      </section>

      <Panel title="Analytics placeholder">
        <p style={{ marginTop: 0 }}>
          Recharts is installed and ready for teacher dashboards. Starter chart points:
        </p>
        <pre
          style={{
            margin: 0,
            padding: 16,
            borderRadius: 16,
            background: "#15231d",
            color: "#edf7f3",
            overflowX: "auto"
          }}
        >
          {JSON.stringify(chartPreview, null, 2)}
        </pre>
      </Panel>
    </main>
  );
}

