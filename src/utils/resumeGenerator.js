import { PERSONAL_INFO, SKILL_CATEGORIES, EXPERIENCE_ITEMS, PROJECTS } from '../data/portfolioData';

/**
 * Generates and downloads a clean, strictly verified printable HTML resume
 * using only confirmed portfolio details (no fabricated metrics or history).
 * If a custom PDF is later placed at /public/Niroopa-K-Resume.pdf, this can
 * be swapped to link directly to that file.
 */
export function downloadVerifiedResume() {
  const skillsHtml = SKILL_CATEGORIES.map(
    (cat) => `
      <div class="skill-group">
        <strong>${cat.title}:</strong>
        <span>${cat.skills.map((s) => s.name).join(', ')}</span>
      </div>
    `
  ).join('');

  const projectsHtml = PROJECTS.map(
    (p) => `
      <div class="item">
        <div class="item-head">
          <strong>${p.title}</strong>
          <span>${p.category}</span>
        </div>
        <p>${p.shortDescription}</p>
      </div>
    `
  ).join('');

  const expHtml = EXPERIENCE_ITEMS.map(
    (exp) => `
      <div class="item">
        <div class="item-head">
          <strong>${exp.role} — ${exp.organization}</strong>
          <span>${exp.period}</span>
        </div>
        <ul>
          ${exp.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    `
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PERSONAL_INFO.name} — Resume</title>
  <style>
    body { font-family: 'Segoe UI', Inter, Arial, sans-serif; color: #202938; max-width: 820px; margin: 36px auto; padding: 0 24px; line-height: 1.55; }
    header { border-bottom: 2px solid #142B49; padding-bottom: 14px; margin-bottom: 20px; }
    h1 { margin: 0; color: #142B49; font-size: 28px; }
    .subtitle { color: #2878D0; font-weight: 600; margin-top: 4px; }
    .links { font-size: 13px; color: #64748B; margin-top: 8px; }
    h2 { color: #142B49; font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; margin-top: 22px; }
    p, li { font-size: 14px; }
    .item { margin-bottom: 12px; }
    .item-head { display: flex; justify-content: space-between; gap: 12px; font-size: 14px; }
    .item-head span { color: #64748B; font-size: 13px; }
    .skill-group { margin-bottom: 6px; font-size: 14px; }
    ul { margin: 6px 0 0 18px; padding: 0; }
    @media print { body { margin: 16px auto; } }
  </style>
</head>
<body>
  <header>
    <h1>${PERSONAL_INFO.name}</h1>
    <div class="subtitle">${PERSONAL_INFO.roleLine}</div>
    <div class="links">
      LinkedIn: ${PERSONAL_INFO.social.linkedin} &nbsp;|&nbsp;
      GitHub: ${PERSONAL_INFO.social.github} &nbsp;|&nbsp;
      Email: ${PERSONAL_INFO.social.emailIsPlaceholder ? '[Add Verified Email]' : PERSONAL_INFO.social.email}
    </div>
  </header>

  <section>
    <h2>Professional Summary</h2>
    <p>${PERSONAL_INFO.summary}</p>
  </section>

  <section>
    <h2>Education</h2>
    <div class="item">
      <div class="item-head">
        <strong>${PERSONAL_INFO.education.institution}</strong>
        <span>Expected Graduation: ${PERSONAL_INFO.education.graduationYear}</span>
      </div>
      <p>Department of ${PERSONAL_INFO.education.department}</p>
    </div>
  </section>

  <section>
    <h2>Experience</h2>
    ${expHtml}
  </section>

  <section>
    <h2>Skills &amp; Expertise</h2>
    ${skillsHtml}
  </section>

  <section>
    <h2>Selected UI/UX Projects</h2>
    ${projectsHtml}
  </section>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Niroopa-K-Resume.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
