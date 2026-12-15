const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatDateShort = (iso) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return String(iso);
  }
};

const getTier = (pct) => {
  if (pct >= 90) return { label: 'Outstanding', color: '#047857', bg: '#ecfdf5', border: '#a7f3d0' };
  if (pct >= 75) return { label: 'Strong', color: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' };
  if (pct >= 60) return { label: 'Moderate', color: '#b45309', bg: '#fffbeb', border: '#fde68a' };
  return { label: 'Needs Focus', color: '#be123c', bg: '#fff1f2', border: '#fecdd3' };
};

// Crisp Vector SVG Horizontal Bar Chart (for Test Scores or Topic Mastery)
const buildHorizontalBarSvg = (items, subtitle = '') => {
  if (!items || items.length === 0) return '';
  const rowH = 30;
  const labelW = 195;
  const barMaxW = 360;
  const rightPad = 56;
  const width = labelW + barMaxW + rightPad;
  const height = items.length * rowH + 24;

  const rows = items
    .map((item, idx) => {
      const y = idx * rowH + 12;
      const pct = Math.max(0, Math.min(100, Math.round(item.value || 0)));
      const fillW = Math.round((pct / 100) * barMaxW);
      const color =
        item.color ||
        (pct >= 80 ? '#10b981' : pct >= 60 ? '#2563eb' : '#e11d48');
      const shortLabel =
        item.label.length > 28 ? `${item.label.slice(0, 27)}…` : item.label;

      const secondaryBar =
        item.secondaryValue !== undefined
          ? `<rect x="${labelW}" y="${y + 13}" width="${Math.round(
              (Math.max(0, Math.min(100, item.secondaryValue)) / 100) * barMaxW
            )}" height="6" rx="3" fill="#6366f1" opacity="0.85" />`
          : '';

      return `
        <g>
          <text x="${labelW - 10}" y="${y + 13}" text-anchor="end" font-size="11" font-weight="600" fill="#1f2937">${escapeHtml(
            shortLabel
          )}</text>
          <rect x="${labelW}" y="${y + 2}" width="${barMaxW}" height="${
        item.secondaryValue !== undefined ? 10 : 14
      }" rx="4" fill="#e5e7eb" />
          <rect x="${labelW}" y="${y + 2}" width="${fillW}" height="${
        item.secondaryValue !== undefined ? 10 : 14
      }" rx="4" fill="${color}" />
          ${secondaryBar}
          <text x="${labelW + barMaxW + 8}" y="${y + 13}" font-size="11" font-weight="700" fill="#111827">${pct}%</text>
        </g>
      `;
    })
    .join('');

  return `
    <div style="margin-top: 8px;">
      ${
        subtitle
          ? `<p style="font-size:10px;color:#6b7280;margin:0 0 6px 0;">${escapeHtml(
              subtitle
            )}</p>`
          : ''
      }
      <svg viewBox="0 0 ${width} ${height}" width="100%" style="max-height:${
    height + 10
  }px;display:block;">
        ${rows}
      </svg>
    </div>
  `;
};

// Crisp Vector SVG Vertical Histogram (Score Distribution Brackets)
const buildHistogramSvg = (buckets) => {
  if (!buckets || buckets.length === 0) return '';
  const maxVal = Math.max(1, ...buckets.map((b) => b.count));
  const width = 560;
  const chartH = 145;
  const topPad = 24;
  const bottomPad = 32;
  const totalH = chartH + topPad + bottomPad;
  const slotW = width / buckets.length;
  const barW = Math.min(64, slotW * 0.54);

  const cols = buckets
    .map((b, i) => {
      const barH = Math.round((b.count / maxVal) * chartH);
      const x = i * slotW + (slotW - barW) / 2;
      const y = topPad + (chartH - barH);
      const cx = i * slotW + slotW / 2;
      return `
        <g>
          <rect x="${x}" y="${y}" width="${barW}" height="${Math.max(
        barH,
        b.count > 0 ? 4 : 0
      )}" rx="5" fill="${b.color}" />
          <text x="${cx}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="800" fill="#111827">${
        b.count
      }</text>
          <text x="${cx}" y="${
        topPad + chartH + 18
      }" text-anchor="middle" font-size="11" font-weight="700" fill="#374151">${escapeHtml(
        b.label
      )}</text>
        </g>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${width} ${totalH}" width="100%" style="max-height:210px;display:block;">
      <line x1="16" y1="${topPad + chartH}" x2="${width - 16}" y2="${
    topPad + chartH
  }" stroke="#cbd5e1" stroke-width="1.5" />
      ${cols}
    </svg>
  `;
};

const BASE_PDF_STYLES = `
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Arial, sans-serif;
    color: #0f172a;
    background: #f1f5f9;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .toolbar {
    position: sticky;
    top: 0;
    z-index: 50;
    background: #0f172a;
    color: #fff;
    padding: 10px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-size: 13px;
  }
  .toolbar button {
    background: #2563eb;
    color: #fff;
    border: none;
    padding: 8px 16px;
    border-radius: 8px;
    font-weight: 700;
    cursor: pointer;
    font-size: 13px;
  }
  .toolbar button.secondary {
    background: #334155;
  }
  .page {
    max-width: 820px;
    margin: 20px auto;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 8px 30px rgba(15, 23, 42, 0.12);
    padding: 28px 32px;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 2.5px solid #1d4ed8;
    padding-bottom: 14px;
    margin-bottom: 18px;
    gap: 16px;
  }
  .brand-tag {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #1d4ed8;
  }
  .brand-title {
    font-size: 22px;
    font-weight: 900;
    color: #0f172a;
    margin: 2px 0;
  }
  .brand-sub {
    font-size: 11.5px;
    color: #475569;
    margin: 0;
  }
  .report-badge {
    text-align: right;
  }
  .pill {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 10.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .section {
    margin-top: 18px;
    break-inside: avoid;
  }
  .section-title {
    font-size: 12.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #1e3a8a;
    margin: 0 0 8px 0;
    border-left: 3.5px solid #2563eb;
    padding-left: 8px;
  }
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }
  .kpi-grid-5 {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
  }
  .kpi-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 10px 12px;
  }
  .kpi-label {
    font-size: 9.5px;
    font-weight: 700;
    text-transform: uppercase;
    color: #64748b;
  }
  .kpi-val {
    font-size: 20px;
    font-weight: 900;
    color: #0f172a;
    margin-top: 2px;
  }
  .kpi-sub {
    font-size: 10px;
    color: #64748b;
    margin-top: 2px;
  }
  .card {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 14px;
    background: #ffffff;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11.5px;
  }
  th {
    background: #f1f5f9;
    color: #334155;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    font-weight: 800;
    text-align: left;
    padding: 8px 10px;
    border-bottom: 1.5px solid #cbd5e1;
  }
  td {
    padding: 7.5px 10px;
    border-bottom: 1px solid #e2e8f0;
    color: #1e293b;
  }
  tr:nth-child(even) td {
    background: #f8fafc;
  }
  .notes-box {
    background: #eff6ff;
    border: 1.5px solid #bfdbfe;
    border-radius: 12px;
    padding: 14px 16px;
    font-size: 12px;
    line-height: 1.6;
    color: #1e293b;
    white-space: pre-wrap;
  }
  .zone-chip {
    display: inline-block;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 10.5px;
    font-weight: 700;
    margin: 2px 4px 2px 0;
  }
  .footer {
    margin-top: 24px;
    padding-top: 12px;
    border-top: 1px solid #cbd5e1;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    font-size: 10.5px;
    color: #64748b;
    break-inside: avoid;
  }
  @media print {
    body { background: #ffffff; }
    .toolbar { display: none !important; }
    .page {
      margin: 0;
      max-width: none;
      box-shadow: none;
      border-radius: 0;
      padding: 0;
    }
  }
`;

const openPrintWindow = (html, docTitle) => {
  const win = window.open('', '_blank', 'width=960,height=780');
  if (!win) {
    alert('Pop-up blocked by browser. Please allow pop-ups for this site to generate the PDF report.');
    return false;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.document.title = docTitle;
  setTimeout(() => {
    try {
      win.focus();
      win.print();
    } catch {
      // User can click the toolbar Print/Save PDF button manually
    }
  }, 350);
  return true;
};

// =============================================================================
// 1. INDIVIDUAL STUDENT EVALUATION PDF
// =============================================================================
export const openIndividualStudentPdf = ({
  student,
  classLabel,
  reportTitle,
  testRows, // [{ title, date, correct, total, percentage, batchAvg, tabSwitches }]
  summary, // { avgPercent, highestPercent, totalCorrect, totalQuestions, totalTabSwitches }
  practiceMetrics = null,
  includePractice = false,
  includeContact = false,
  teacherNotes = '',
}) => {
  const tier = getTier(summary.avgPercent);
  const generatedOn = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const testChartSvg = buildHorizontalBarSvg(
    testRows.map((r) => ({
      label: r.title,
      value: r.percentage,
      secondaryValue: r.batchAvg !== null ? r.batchAvg : undefined,
    })),
    'Primary bar: Student Score %  •  Thin indigo bar underneath: Batch Average %'
  );

  const practiceTopicSvg =
    includePractice && practiceMetrics && practiceMetrics.topicStats?.length > 0
      ? buildHorizontalBarSvg(
          practiceMetrics.topicStats
            .filter((t) => t.answered > 0)
            .map((t) => ({
              label: `${t.shortTitle || t.title} (${t.answered}/${t.total})`,
              value: t.firstTryAccuracy,
            })),
          'Chapter-wise First-Try Accuracy % from Practice MCQ Arena'
        )
      : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(student.name)} — Evaluation Report | Pi & Pixels</title>
  <style>${BASE_PDF_STYLES}</style>
</head>
<body>
  <div class="toolbar">
    <span><strong>Pi &amp; Pixels PDF Studio</strong> — Individual Report for ${escapeHtml(
      student.name
    )}</span>
    <div style="display:flex;gap:8px;">
      <button onclick="window.print()">Download / Print PDF</button>
      <button class="secondary" onclick="window.close()">Close</button>
    </div>
  </div>

  <div class="page">
    <div class="header">
      <div>
        <div class="brand-tag">Pi &amp; Pixels • Academy of Computer Science</div>
        <div class="brand-title">Student Evaluation Report</div>
        <p class="brand-sub">${escapeHtml(reportTitle)} • Guided by Subhasis Das</p>
      </div>
      <div class="report-badge">
        <span class="pill" style="background:${tier.bg};color:${tier.color};border:1px solid ${tier.border};">
          ${tier.label} (${summary.avgPercent}%)
        </span>
        <div style="font-size:10.5px;color:#64748b;margin-top:6px;">Date: <strong>${generatedOn}</strong></div>
      </div>
    </div>

    <!-- Student Identity Strip -->
    <div class="card" style="background:#f8fafc;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding:12px 16px;">
      <div>
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Student Name</div>
        <div style="font-size:16px;font-weight:900;color:#0f172a;">${escapeHtml(student.name)}</div>
      </div>
      <div>
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Class &amp; Board</div>
        <div style="font-size:13px;font-weight:800;color:#1e3a8a;">${escapeHtml(classLabel)} (${escapeHtml(
    student.board || 'ICSE'
  )})</div>
      </div>
      ${
        includeContact
          ? `<div>
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Contact</div>
        <div style="font-size:12px;font-weight:700;color:#334155;">${escapeHtml(
          student.phone || '—'
        )}</div>
      </div>`
          : ''
      }
      <div>
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Tests Evaluated</div>
        <div style="font-size:13px;font-weight:800;color:#0f172a;">${testRows.length} Digital Test(s)</div>
      </div>
    </div>

    <!-- Executive KPIs -->
    <div class="section">
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Combined Avg</div>
          <div class="kpi-val" style="color:${tier.color};">${summary.avgPercent}%</div>
          <div class="kpi-sub">${summary.totalCorrect}/${summary.totalQuestions} correct</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Highest Test</div>
          <div class="kpi-val" style="color:#047857;">${summary.highestPercent}%</div>
          <div class="kpi-sub">Best evaluated score</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Exam Focus</div>
          <div class="kpi-val" style="color:${
            summary.totalTabSwitches > 0 ? '#b45309' : '#047857'
          };">${summary.totalTabSwitches}</div>
          <div class="kpi-sub">Total tab switches</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${includePractice ? 'Practice 1st-Try' : 'Standing'}</div>
          <div class="kpi-val" style="color:#4338ca;">${
            includePractice && practiceMetrics
              ? `${practiceMetrics.firstTryPercent}%`
              : tier.label
          }</div>
          <div class="kpi-sub">${
            includePractice && practiceMetrics
              ? `${practiceMetrics.totalAnswered}/${practiceMetrics.totalQuestions} MCQs solved`
              : 'Overall assessment'
          }</div>
        </div>
      </div>
    </div>

    <!-- Test Breakdown Table -->
    ${
      testRows.length > 0
        ? `
      <div class="section">
        <h3 class="section-title">Digital Test Performance Breakdown</h3>
        <table>
          <thead>
            <tr>
              <th>Test Title</th>
              <th>Date</th>
              <th style="text-align:center;">Score</th>
              <th style="text-align:center;">Student %</th>
              <th style="text-align:center;">Batch Avg</th>
              <th style="text-align:center;">Tab Switches</th>
              <th style="text-align:right;">Standing</th>
            </tr>
          </thead>
          <tbody>
            ${testRows
              .map((r) => {
                const rt = getTier(r.percentage);
                return `
                <tr>
                  <td style="font-weight:700;">${escapeHtml(r.title)}</td>
                  <td>${formatDateShort(r.date)}</td>
                  <td style="text-align:center;font-weight:700;">${r.correct}/${r.total}</td>
                  <td style="text-align:center;font-weight:900;color:${rt.color};">${r.percentage}%</td>
                  <td style="text-align:center;color:#4f46e5;font-weight:700;">${
                    r.batchAvg !== null ? `${r.batchAvg}%` : '—'
                  }</td>
                  <td style="text-align:center;">${r.tabSwitches || 0}</td>
                  <td style="text-align:right;">
                    <span class="pill" style="background:${rt.bg};color:${rt.color};border:1px solid ${rt.border};font-size:9.5px;">${rt.label}</span>
                  </td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="section card">
        <h3 class="section-title">Visual Score Comparison (Student vs. Batch Average)</h3>
        ${testChartSvg}
      </div>
    `
        : ''
    }

    <!-- Optional Practice Diagnostics -->
    ${
      includePractice && practiceMetrics
        ? `
      <div class="section card">
        <h3 class="section-title">Practice MCQ Diagnostics (Strong &amp; Weak Zones)</h3>
        <div style="display:flex;flex-wrap:wrap;gap:14px;margin-bottom:8px;font-size:11.5px;">
          <div><strong>Solved:</strong> ${practiceMetrics.totalAnswered}/${
            practiceMetrics.totalQuestions
          }</div>
          <div><strong>Current Mastery:</strong> ${practiceMetrics.overallPercent}%</div>
          <div><strong>1st-Try Correctness:</strong> ${practiceMetrics.firstTryPercent}%</div>
        </div>
        <div style="margin-bottom:6px;">
          <strong style="font-size:11px;color:#047857;">Strong Chapters: </strong>
          ${
            practiceMetrics.strongZones.length > 0
              ? practiceMetrics.strongZones
                  .map(
                    (z) =>
                      `<span class="zone-chip" style="background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;">${escapeHtml(
                        z.shortTitle || z.title
                      )} (${z.firstTryAccuracy}%)</span>`
                  )
                  .join('')
              : '<span style="font-size:11px;color:#64748b;">None recorded yet</span>'
          }
        </div>
        <div style="margin-bottom:6px;">
          <strong style="font-size:11px;color:#be123c;">Needs Revision: </strong>
          ${
            practiceMetrics.weakZones.length > 0
              ? practiceMetrics.weakZones
                  .map(
                    (z) =>
                      `<span class="zone-chip" style="background:#fff1f2;color:#be123c;border:1px solid #fecdd3;">${escapeHtml(
                        z.shortTitle || z.title
                      )} (${z.firstTryAccuracy}%)</span>`
                  )
                  .join('')
              : '<span style="font-size:11px;color:#047857;">No weak zones flagged!</span>'
          }
        </div>
        ${practiceTopicSvg}
      </div>
    `
        : ''
    }

    <!-- Teacher Personal Remarks -->
    <div class="section">
      <h3 class="section-title">Teacher's Evaluation Remarks &amp; Action Plan</h3>
      <div class="notes-box">${escapeHtml(
        teacherNotes.trim() ||
          'Consistent effort observed. Review missed questions carefully, practice dry runs on paper, and focus on improving first-try accuracy before the next assessment.'
      )}</div>
    </div>

    <div class="footer">
      <div>
        <strong>Pi &amp; Pixels — Academy of Computer Science</strong><br />
        Shyamnagar • https://piandpixels.in • +91 74498 58122
      </div>
      <div style="text-align:right;">
        <div style="font-weight:800;color:#0f172a;font-size:12px;">Subhasis Das</div>
        <div>Computer Science Mentor • Verified Digital Report</div>
      </div>
    </div>
  </div>
</body>
</html>`;

  return openPrintWindow(html, `${student.name} - Evaluation Report`);
};

// =============================================================================
// 2. COMBINED BATCH PERFORMANCE ANALYSIS PDF
// =============================================================================
export const openBatchAnalysisPdf = ({
  classLabel,
  reportTitle,
  selectedTests, // [{ id, title, avgPercent, attemptCount }]
  stats, // { studentCount, avgPercent, medianPercent, highestPercent, lowestPercent, excellenceCount }
  buckets, // [{ label, count, color }]
  matrixRows, // [{ rank, name, scoresByTest: { [testId]: { correct, total, percentage } | null }, combinedAvg, testsTaken, tabSwitches }]
  toughQuestions = [], // [{ testTitle, qNum, question, missRate, missedBy, total }]
  weakPracticeTopics = [], // [{ title, avgFirstTry, weakCount }]
  batchNotes = '',
}) => {
  const generatedOn = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const histSvg = buildHistogramSvg(buckets);
  const testComparisonSvg =
    selectedTests.length > 1
      ? buildHorizontalBarSvg(
          selectedTests.map((t) => ({
            label: `${t.title} (${t.attemptCount} att.)`,
            value: t.avgPercent,
          })),
          'Average Batch Score % per Digital Test'
        )
      : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(classLabel)} Batch Analysis | Pi & Pixels</title>
  <style>${BASE_PDF_STYLES}</style>
</head>
<body>
  <div class="toolbar">
    <span><strong>Pi &amp; Pixels PDF Studio</strong> — Batch Performance Analysis (${escapeHtml(
      classLabel
    )})</span>
    <div style="display:flex;gap:8px;">
      <button onclick="window.print()">Download / Print PDF</button>
      <button class="secondary" onclick="window.close()">Close</button>
    </div>
  </div>

  <div class="page">
    <div class="header">
      <div>
        <div class="brand-tag">Pi &amp; Pixels • Batch Performance Analytics</div>
        <div class="brand-title">${escapeHtml(reportTitle)}</div>
        <p class="brand-sub">Batch: <strong>${escapeHtml(classLabel)}</strong> • ${
    selectedTests.length
  } Test(s) Combined • Mentor: Subhasis Das</p>
      </div>
      <div class="report-badge">
        <span class="pill" style="background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;">
          Batch Avg: ${stats.avgPercent}%
        </span>
        <div style="font-size:10.5px;color:#64748b;margin-top:6px;">Generated: <strong>${generatedOn}</strong></div>
      </div>
    </div>

    <!-- 5 Batch KPIs -->
    <div class="section">
      <div class="kpi-grid-5">
        <div class="kpi-card">
          <div class="kpi-label">Appeared</div>
          <div class="kpi-val">${stats.studentCount}</div>
          <div class="kpi-sub">Students</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Batch Avg</div>
          <div class="kpi-val" style="color:#1d4ed8;">${stats.avgPercent}%</div>
          <div class="kpi-sub">Mean score</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Median</div>
          <div class="kpi-val" style="color:#4338ca;">${stats.medianPercent}%</div>
          <div class="kpi-sub">Middle score</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Top / Low</div>
          <div class="kpi-val" style="font-size:16px;padding-top:3px;">
            <span style="color:#047857;">${stats.highestPercent}%</span> / <span style="color:#be123c;">${stats.lowestPercent}%</span>
          </div>
          <div class="kpi-sub">Score range</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">80%+ Club</div>
          <div class="kpi-val" style="color:#047857;">${stats.excellenceCount}</div>
          <div class="kpi-sub">High scorers</div>
        </div>
      </div>
    </div>

    <!-- Visual Charts -->
    <div class="section card">
      <h3 class="section-title">Batch Score Distribution (Students per Bracket)</h3>
      ${histSvg}
      ${
        testComparisonSvg
          ? `<div style="margin-top:14px;padding-top:12px;border-top:1px solid #e2e8f0;">
               <h4 style="font-size:11px;font-weight:800;text-transform:uppercase;color:#334155;margin:0 0 4px 0;">Test-by-Test Batch Averages</h4>
               ${testComparisonSvg}
             </div>`
          : ''
      }
    </div>

    <!-- Full Merit & Multi-Test Matrix -->
    <div class="section">
      <h3 class="section-title">Batch Merit List &amp; Test Score Matrix</h3>
      <table>
        <thead>
          <tr>
            <th style="width:42px;text-align:center;">Rank</th>
            <th>Student Name</th>
            ${selectedTests
              .map(
                (t) =>
                  `<th style="text-align:center;">${escapeHtml(
                    t.title.length > 18 ? `${t.title.slice(0, 17)}…` : t.title
                  )}</th>`
              )
              .join('')}
            <th style="text-align:center;">Combined %</th>
            <th style="text-align:center;">Switches</th>
            <th style="text-align:right;">Tier</th>
          </tr>
        </thead>
        <tbody>
          ${matrixRows
            .map((r) => {
              const tier = getTier(r.combinedAvg);
              return `
              <tr>
                <td style="text-align:center;font-weight:800;">#${r.rank}</td>
                <td style="font-weight:700;">${escapeHtml(r.name)}</td>
                ${selectedTests
                  .map((t) => {
                    const cell = r.scoresByTest[t.id];
                    return cell
                      ? `<td style="text-align:center;"><strong>${cell.percentage}%</strong> <span style="color:#64748b;font-size:10px;">(${cell.correct}/${cell.total})</span></td>`
                      : `<td style="text-align:center;color:#94a3b8;">Absent</td>`;
                  })
                  .join('')}
                <td style="text-align:center;font-weight:900;color:${tier.color};">${r.combinedAvg}%</td>
                <td style="text-align:center;color:${
                  r.tabSwitches > 0 ? '#b45309' : '#64748b'
                };">${r.tabSwitches}</td>
                <td style="text-align:right;">
                  <span class="pill" style="background:${tier.bg};color:${tier.color};border:1px solid ${tier.border};font-size:9.5px;">${tier.label}</span>
                </td>
              </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>

    <!-- Toughest Questions & Weak Practice Topics -->
    ${
      toughQuestions.length > 0 || weakPracticeTopics.length > 0
        ? `
      <div class="section card">
        <h3 class="section-title">Batch Weak Areas &amp; Revision Priorities</h3>
        ${
          toughQuestions.length > 0
            ? `
          <p style="font-size:11px;font-weight:800;color:#be123c;margin:0 0 6px 0;">Most Missed Digital Test Questions:</p>
          <table style="margin-bottom:12px;">
            <thead>
              <tr>
                <th>Test / Q#</th>
                <th>Question Preview</th>
                <th style="text-align:right;">Miss Rate</th>
              </tr>
            </thead>
            <tbody>
              ${toughQuestions
                .slice(0, 6)
                .map(
                  (q) => `
                <tr>
                  <td style="font-weight:700;white-space:nowrap;">${escapeHtml(
                    q.testTitle.slice(0, 16)
                  )} • Q${q.qNum}</td>
                  <td>${escapeHtml(q.question.split('\n')[0].slice(0, 90))}</td>
                  <td style="text-align:right;font-weight:800;color:#be123c;">${q.missRate}% (${q.missedBy}/${q.total})</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        `
            : ''
        }
        ${
          weakPracticeTopics.length > 0
            ? `
          <p style="font-size:11px;font-weight:800;color:#1e3a8a;margin:4px 0 4px 0;">Practice Arena Chapters Needing Class Revision:</p>
          <div>
            ${weakPracticeTopics
              .map(
                (t) =>
                  `<span class="zone-chip" style="background:#fff1f2;color:#be123c;border:1px solid #fecdd3;">${escapeHtml(
                    t.title
                  )} • Avg 1st-Try: ${t.avgFirstTry}% (${t.weakCount} weak)</span>`
              )
              .join('')}
          </div>
        `
            : ''
        }
      </div>
    `
        : ''
    }

    <!-- Batch Observations -->
    <div class="section">
      <h3 class="section-title">Mentor's Batch Observations &amp; Teaching Plan</h3>
      <div class="notes-box">${escapeHtml(
        batchNotes.trim() ||
          'Review the top missed questions together in the next class session and assign targeted Practice Arena revisions for students scoring below 60%.'
      )}</div>
    </div>

    <div class="footer">
      <div>
        <strong>Pi &amp; Pixels — Academy of Computer Science</strong><br />
        Shyamnagar • https://piandpixels.in • Internal Batch Analysis
      </div>
      <div style="text-align:right;">
        <div style="font-weight:800;color:#0f172a;font-size:12px;">Subhasis Das</div>
        <div>Computer Science Mentor • Generated ${generatedOn}</div>
      </div>
    </div>
  </div>
</body>
</html>`;

  return openPrintWindow(html, `${classLabel} - Batch Analysis Report`);
};