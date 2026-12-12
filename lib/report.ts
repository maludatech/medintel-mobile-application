import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { APP_NAME } from "./constants";

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const fmt = (s: string) => s.replaceAll("_", " ");

const DISCLAIMER =
  "Disclaimer: This report is AI-generated and not a medical diagnosis. Always consult a qualified healthcare professional for medical advice.";

function page(info: [string, string][], head: string[], rows: string[][]) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { font-family: -apple-system, Helvetica, Arial, sans-serif; margin: 0; color: #111; }
  .banner { background: #22c55e; color: #fff; padding: 22px 32px; font-size: 22px; font-weight: bold; }
  .content { padding: 24px 32px; }
  .info p { margin: 6px 0; font-size: 14px; }
  table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
  th { background: #22c55e; color: #fff; padding: 8px; text-align: left; }
  td { padding: 8px; border-bottom: 1px solid #e5e7eb; vertical-align: top; }
  .disclaimer { margin-top: 28px; color: #787878; font-size: 11px; }
</style></head><body>
<div class="banner">${esc(APP_NAME)} AI - Symptom Report</div>
<div class="content">
  <div class="info">${info.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join("")}</div>
  <table>
    <tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
    ${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
  </table>
  <p class="disclaimer">${esc(DISCLAIMER)}</p>
</div></body></html>`;
}

async function sharePdf(html: string) {
  const { uri } = await Print.printToFileAsync({ html });
  if (!(await Sharing.isAvailableAsync())) {
    throw new Error("Sharing isn't available on this device.");
  }
  await Sharing.shareAsync(uri, {
    mimeType: "application/pdf",
    dialogTitle: "MedIntel report",
    UTI: "com.adobe.pdf",
  });
}

export function shareSymptomReport(opts: {
  patient: string;
  duration: string;
  severity: string;
  symptoms: string[];
  results: { name: string; likelihood: number; risk: string; recommendation: string }[];
}) {
  return sharePdf(
    page(
      [
        ["Patient", opts.patient],
        ["Duration", opts.duration],
        ["Severity", opts.severity],
        ["Selected symptoms", opts.symptoms.map(fmt).join(", ") || "None selected"],
      ],
      ["#", "Condition", "Likelihood", "Risk", "Recommendation"],
      opts.results.map((r, i) => [
        String(i + 1),
        r.name,
        `${r.likelihood ?? 0}%`,
        r.risk,
        r.recommendation,
      ]),
    ),
  );
}

export function shareHistoryReport(opts: {
  patient: string;
  entry: {
    date: string;
    time: string;
    duration?: string;
    severity: string;
    riskLevel: string;
    AIPrediction: string;
    confidentialScore: number;
    symptoms: string;
  };
}) {
  const e = opts.entry;
  const info: [string, string][] = [
    ["Patient", opts.patient],
    ["Date", `${e.date} ${e.time}`],
    ...(e.duration ? ([["Duration", e.duration]] as [string, string][]) : []),
    ["Severity", e.severity],
    ["Risk level", e.riskLevel],
    ["AI prediction", e.AIPrediction],
    ["Confidence score", `${e.confidentialScore}%`],
  ];
  const symptoms = e.symptoms ? e.symptoms.split(", ") : [];
  return sharePdf(
    page(info, ["#", "Symptom"], symptoms.map((s, i) => [String(i + 1), fmt(s)])),
  );
}
