/**
 * NIROOPA AI — Structured Portfolio Knowledge Base & RAG Engine
 * Strictly grounded in verified portfolio information. Never invents facts,
 * metrics, awards, or unverified personal details.
 */

export const KNOWLEDGE_CHUNKS = [
  {
    id: 'profile',
    title: 'About Niroopa K',
    keywords: ['niroopa', 'about', 'who', 'summary', 'background', 'profile', 'bio', 'goal', 'career', 'objective'],
    content:
      'Niroopa K is an aspiring UI/UX Designer, Artificial Intelligence and Machine Learning student, and technology enthusiast. Professional Summary: "I am an Artificial Intelligence and Machine Learning student passionate about designing intuitive digital experiences and exploring the intersection of design and technology. I enjoy understanding user problems, transforming ideas into meaningful interfaces and continuously developing my technical and creative skills." Short-term goal: Develop strong expertise in UI/UX design, user-centered problem-solving, and frontend development. Long-term goal: Become a skilled technology professional and build a successful career in a reputed multinational company.',
    action: { label: 'View About Section', type: 'section', target: 'about' },
  },
  {
    id: 'education',
    title: 'Educational Background',
    keywords: ['education', 'college', 'university', 'degree', 'bit', 'bannari', 'sathyamangalam', 'graduation', '2029', 'ai', 'ml', 'study'],
    content:
      'Niroopa K is studying at Bannari Amman Institute of Technology (BIT), Sathyamangalam, in the Department of Artificial Intelligence and Machine Learning. Her expected graduation year is 2029.',
    action: { label: 'View Education', type: 'section', target: 'experience' },
  },
  {
    id: 'experience',
    title: 'Professional Experience — Design Series',
    keywords: ['experience', 'work', 'design series', 'job', 'internship', 'role', 'journey', 'collaboration'],
    content:
      'Niroopa K serves as a UI/UX Designer at Design Series. Her responsibilities include participating in UI/UX design activities and collaborative design work, working on interface design, wireframing, prototyping, design improvements, and team contributions while continuously developing practical design skills. Exact employment dates are not yet specified in the portfolio.',
    action: { label: 'View Experience Timeline', type: 'section', target: 'experience' },
  },
  {
    id: 'skills-uiux',
    title: 'UI/UX Design Skills',
    keywords: ['skill', 'skills', 'technical', 'ui', 'ux', 'design', 'figma', 'wireframing', 'prototyping', 'research', 'visual', 'flow'],
    content:
      'UI/UX Design skills: Figma, Wireframing, Prototyping, User Research, Visual Design, and User Flows.',
    action: { label: 'Explore Skills', type: 'section', target: 'skills' },
  },
  {
    id: 'skills-tech',
    title: 'Development, Technical Learning & Creative Tools',
    keywords: ['skill', 'skills', 'technical', 'development', 'frontend', 'html', 'css', 'javascript', 'python', 'sql', 'canva', 'capcut', 'ai', 'tools'],
    content:
      'Development & Technical Learning skills: HTML, CSS, JavaScript, Python, SQL. Creative Tools: Canva, CapCut, and AI-powered design tools.',
    action: { label: 'Explore Skills', type: 'section', target: 'skills' },
  },
  {
    id: 'project-habify',
    title: 'Project 01: Habify',
    keywords: ['habify', 'habit', 'companion', 'gamified', 'mobile', 'project', 'case study', 'streak', 'reward'],
    content:
      'Habify is a UI/UX Design Mobile Application concept designed to help users develop positive daily habits and maintain consistency. It introduces a personalized virtual companion, daily habit tracking, progress monitoring and streaks, gamification and reward system, personalized reminders, and an encouraging experience without guilt when users miss a habit. Niroopa contributed user interface design, UX research and problem identification, user flow and information architecture, wireframing and high-fidelity screen design, visual design and interaction planning, and Figma prototyping.',
    action: { label: 'Open Habify Case Study', type: 'route', target: '/projects/habify' },
  },
  {
    id: 'project-nest',
    title: 'Project 02: NEST Website Design',
    keywords: ['nest', 'website', 'web', 'placement', 'apply', 'learn', 'practice', 'placed', 'project'],
    content:
      'NEST Website Design is a UI/UX Web Design exploration focused on improving the presentation of the NEST platform and its learning and placement journey: Apply → Learn → Practice → Get Placed. It showcases interface improvements, visual hierarchy, navigation, and user experience decisions.',
    action: { label: 'Open NEST Case Study', type: 'route', target: '/projects/nest-website-design' },
  },
  {
    id: 'project-refill-kiosk',
    title: 'Project 03: Refill Kiosk Interface',
    keywords: ['refill', 'kiosk', 'shampoo', 'soap', 'body wash', 'oil', 'touch', 'voice', 'button', 'qr', 'upi', 'payment', 'project'],
    content:
      'Refill Kiosk Interface is an interactive UI/UX Kiosk concept for products such as shampoo, soap, body wash, and oil. It includes touch-based interaction, button-based interaction, a voice interaction concept, and a QR and UPI payment flow.',
    action: { label: 'Open Refill Kiosk Case Study', type: 'route', target: '/projects/refill-kiosk-interface' },
  },
  {
    id: 'project-capcut',
    title: 'Project 04: CapCut Video Editing',
    keywords: ['capcut', 'video', 'editing', 'coffee', 'transitions', 'music', 'creative', 'media', 'storytelling', 'project'],
    content:
      'CapCut Video Editing (Creative Media | Video Editing) showcases Niroopa’s practical video editing exploration in CapCut, including her first coffee-themed video edit. She experimented with creative transitions, visual effects, timing, music synchronization, and visual storytelling.',
    action: { label: 'Open CapCut Showcase Details', type: 'route', target: '/projects/capcut-video-editing' },
  },
  {
    id: 'projects-overview',
    title: 'All Projects & Creative Media Overview',
    keywords: ['projects', 'portfolio', 'work', 'case studies', 'list', 'explore'],
    content:
      'Niroopa K’s portfolio features: 1) Habify (UI/UX Design | Mobile Application), 2) NEST Website Design (UI/UX Design | Web Design), 3) Refill Kiosk Interface (UI/UX Design | Interactive Kiosk), and 4) CapCut Video Editing (Creative Media | Video Editing, including her first coffee-themed video edit).',
    action: { label: 'View All Projects', type: 'section', target: 'projects' },
  },
  {
    id: 'contact-resume',
    title: 'Contact & Resume',
    keywords: ['contact', 'reach', 'linkedin', 'github', 'email', 'instagram', 'resume', 'cv', 'download', 'hire', 'connect'],
    content:
      'You can connect with Niroopa K on LinkedIn (https://linkedin.com/in/niroopa-k-a2b8b9367) and GitHub (https://github.com/niroopa07), or use the contact form in the Contact section. You can also download her verified resume directly from the navigation bar, hero section, or contact section.',
    action: { label: 'Go to Contact Section', type: 'section', target: 'contact' },
  },
];

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'for', 'to', 'of', 'in',
  'me', 'her', 'she', 'about', 'what', 'are', 'how', 'can', 'i', 'where', 'tell', 'show', 'do', 'does',
]);

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

export function retrieveContext(query, topK = 3) {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return KNOWLEDGE_CHUNKS.slice(0, 2);

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    const contentLower = `${chunk.title} ${chunk.content}`.toLowerCase();
    let score = 0;

    for (const token of queryTokens) {
      if (chunk.keywords.some((kw) => kw.includes(token) || token.includes(kw))) {
        score += 3;
      }
      if (contentLower.includes(token)) {
        score += 1.5;
      }
    }

    if (query.toLowerCase().includes('habify') && chunk.id === 'project-habify') score += 8;
    if (query.toLowerCase().includes('nest') && chunk.id === 'project-nest') score += 8;
    if (query.toLowerCase().includes('kiosk') && chunk.id === 'project-refill-kiosk') score += 8;
    if ((query.toLowerCase().includes('capcut') || query.toLowerCase().includes('coffee')) && chunk.id === 'project-capcut') score += 8;
    if (query.toLowerCase().includes('resume') && chunk.id === 'contact-resume') score += 6;

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((item) => item.score > 0).slice(0, topK);
  return top.map((item) => item.chunk);
}

export function buildGroundedFallbackReply(query, retrievedChunks) {
  const q = query.toLowerCase();

  const unavailableSignals = ['gpa', 'cgpa', 'marks', 'grade', 'phone', 'mobile number', 'address', 'salary', 'age', 'award', 'certificate'];
  if (unavailableSignals.some((sig) => q.includes(sig))) {
    return {
      reply:
        "I don't have that specific information in Niroopa's verified portfolio knowledge base. You can reach out to her directly via LinkedIn (https://linkedin.com/in/niroopa-k-a2b8b9367) or the Contact section for additional details.",
      actions: [{ label: 'Go to Contact Section', type: 'section', target: 'contact' }],
    };
  }

  if (!retrievedChunks || retrievedChunks.length === 0) {
    return {
      reply:
        "I don't have verified information on that specific topic yet. I can help you explore Niroopa's background, UI/UX projects (Habify, NEST Website Design, Refill Kiosk Interface), CapCut Video Editing, skills, Design Series experience, education at BIT, or contact & resume links!",
      actions: [
        { label: 'Explore Projects', type: 'section', target: 'projects' },
        { label: 'View Skills', type: 'section', target: 'skills' },
      ],
    };
  }

  const primary = retrievedChunks[0];
  const secondary = retrievedChunks[1];

  let reply = primary.content;
  if (
    secondary &&
    (q.includes('skill') || q.includes('tell me about niroopa') || q.includes('who is')) &&
    secondary.id !== primary.id
  ) {
    reply += `\n\n${secondary.content}`;
  }

  const actions = [];
  if (primary.action) actions.push(primary.action);
  if (q.includes('resume')) {
    actions.push({ label: 'Download Resume', type: 'resume', target: 'download' });
  }

  return { reply, actions };
}

export async function generatePortfolioReply({ message, history = [] }) {
  const retrieved = retrieveContext(message, 3);
  const apiKey = process.env.LLM_API_KEY;
  const provider = (process.env.LLM_PROVIDER || 'openai').toLowerCase();
  const model = process.env.LLM_MODEL || (provider === 'gemini' ? 'gemini-3.5-flash-lite' : 'gpt-4o-mini');

  if (!apiKey) {
    return {
      ...buildGroundedFallbackReply(message, retrieved),
      mode: 'rag-grounded',
    };
  }

  const contextText = retrieved.map((c) => `[${c.title}]\n${c.content}`).join('\n\n');
  const systemPrompt = `You are "NIROOPA AI – Personal Portfolio Assistant" on Niroopa K's portfolio website.
Answer concisely, warmly, and professionally using ONLY the verified portfolio context provided below.
CRITICAL RULES:
1. NEVER invent qualifications, employment dates, awards, certifications, GPA, metrics, or live app links.
2. If the user asks for information not present in the context, politely state that you do not have that information.
3. Recommend relevant projects or portfolio sections when helpful.

VERIFIED PORTFOLIO CONTEXT:
${contextText || 'No directly matching section found.'}`;

  try {
    if (provider === 'gemini') {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
              ...history.slice(-6).map((m) => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }],
              })),
              { role: 'user', parts: [{ text: message }] },
            ],
            generationConfig: { temperature: 0.3, maxOutputTokens: 350 },
          }),
        }
      );
      if (!geminiRes.ok) throw new Error(`Gemini API error: ${geminiRes.status}`);
      const data = await geminiRes.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        return {
          reply: text,
          actions: retrieved[0]?.action ? [retrieved[0].action] : [],
          mode: 'llm-gemini',
        };
      }
    } else {
      const endpoint =
        provider === 'groq'
          ? 'https://api.groq.com/openai/v1/chat/completions'
          : 'https://api.openai.com/v1/chat/completions';

      const llmRes = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.3,
          max_tokens: 350,
          messages: [
            { role: 'system', content: systemPrompt },
            ...history.slice(-6).map((m) => ({ role: m.role, content: m.content })),
            { role: 'user', content: message },
          ],
        }),
      });
      if (!llmRes.ok) throw new Error(`LLM API error: ${llmRes.status}`);
      const data = await llmRes.json();
      const text = data?.choices?.[0]?.message?.content;
      if (text) {
        return {
          reply: text,
          actions: retrieved[0]?.action ? [retrieved[0].action] : [],
          mode: `llm-${provider}`,
        };
      }
    }
  } catch (err) {
    console.error('LLM fallback triggered:', err.message);
  }

  return {
    ...buildGroundedFallbackReply(message, retrieved),
    mode: 'rag-fallback',
  };
}
