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
    keywords: ['skill', 'skills', 'technical', 'ui', 'ux', 'design', 'figma', 'wireframing', 'prototyping', 'research', 'persona', 'flow', 'typography', 'color', 'colour', 'auto layout', 'responsive'],
    content:
      'UI/UX Design skills: Figma, Wireframing, Prototyping, User Research, User Personas, User Flows, Design Systems, Typography, Colour Theory, Auto Layout, and Responsive Design.',
    action: { label: 'Explore Skills', type: 'section', target: 'skills' },
  },
  {
    id: 'skills-tech',
    title: 'Development, AI/ML & Creative Skills',
    keywords: ['skill', 'skills', 'technical', 'development', 'frontend', 'html', 'css', 'javascript', 'react', 'python', 'ai', 'machine learning', 'generative', 'canva', 'capcut'],
    content:
      'Development skills: HTML, CSS, JavaScript, React JS. AI & Machine Learning skills: Python, Artificial Intelligence fundamentals, Machine Learning fundamentals, Generative AI, AI tools and experimentation. Creative Tools: Canva, CapCut.',
    action: { label: 'Explore Skills', type: 'section', target: 'skills' },
  },
  {
    id: 'project-habitbuddy',
    title: 'Project 01: HabitBuddy – Grow Habits, Nurture Life',
    keywords: ['habitbuddy', 'habit', 'buddy', 'companion', 'gamified', 'mobile', 'project', 'case study', 'streak'],
    content:
      'HabitBuddy – Grow Habits, Nurture Life is a UI/UX Design Mobile Application concept. Problem: Users often forget to track habits, struggle with consistency, and lose motivation after missing daily goals. Solution: A user-friendly habit-tracking experience with a personalized virtual companion called Buddy that encourages users without guilt or pressure. Key features: personalized virtual companion, habit creation and tracking, daily progress tracking, streaks and milestones, rewards and gamification, flexible reminders, encouragement after missed habits, and a growth/progression system.',
    action: { label: 'Open HabitBuddy Case Study', type: 'route', target: '/projects/habitbuddy' },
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
    id: 'project-bit-campus',
    title: 'Project 03: BIT Campus Navigation',
    keywords: ['bit', 'campus', 'navigation', 'map', 'hostel', 'library', 'food', 'sports', 'academic', 'project'],
    content:
      'BIT Campus Navigation is a UI/UX Navigation System concept designed to help students and visitors find important college facilities: Academic blocks, Hostels, Food facilities, Library, Sports facilities, and Administrative areas. It showcases information architecture, navigation categories, and wireframe exploration.',
    action: { label: 'Open BIT Campus Nav Case Study', type: 'route', target: '/projects/bit-campus-navigation' },
  },
  {
    id: 'project-refill-kiosk',
    title: 'Project 04: Refill Kiosk Interface',
    keywords: ['refill', 'kiosk', 'shampoo', 'soap', 'body wash', 'oil', 'touch', 'voice', 'button', 'qr', 'upi', 'payment', 'project'],
    content:
      'Refill Kiosk Interface is an interactive UI/UX Kiosk concept for products such as shampoo, soap, body wash, and oil. It includes touch-based interaction, button-based interaction, a voice interaction concept, and a QR and UPI payment flow.',
    action: { label: 'Open Refill Kiosk Case Study', type: 'route', target: '/projects/refill-kiosk-interface' },
  },
  {
    id: 'project-music-event',
    title: 'Project 05: Music Event Booking Application',
    keywords: ['music', 'event', 'booking', 'concert', 'ticket', 'artist', 'mobile', 'project'],
    content:
      'Music Event Booking Application is a UI/UX Mobile Application concept focused on discovering events, exploring artists, and booking tickets through a simple user experience.',
    action: { label: 'Open Music Event Case Study', type: 'route', target: '/projects/music-event-booking' },
  },
  {
    id: 'projects-overview',
    title: 'All UI/UX Projects Overview',
    keywords: ['projects', 'portfolio', 'work', 'case studies', 'list', 'explore'],
    content:
      'Niroopa K has 5 featured UI/UX Design projects: 1) HabitBuddy – Grow Habits, Nurture Life (Mobile App), 2) NEST Website Design (Web Design), 3) BIT Campus Navigation (Navigation System), 4) Refill Kiosk Interface (Interactive Kiosk), and 5) Music Event Booking Application (Mobile App).',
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

    // Boost exact project/section matches
    if (query.toLowerCase().includes('habitbuddy') && chunk.id === 'project-habitbuddy') score += 8;
    if (query.toLowerCase().includes('nest') && chunk.id === 'project-nest') score += 8;
    if (query.toLowerCase().includes('campus') && chunk.id === 'project-bit-campus') score += 8;
    if (query.toLowerCase().includes('kiosk') && chunk.id === 'project-refill-kiosk') score += 8;
    if (query.toLowerCase().includes('music') && chunk.id === 'project-music-event') score += 8;
    if (query.toLowerCase().includes('resume') && chunk.id === 'contact-resume') score += 6;

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((item) => item.score > 0).slice(0, topK);
  return top.map((item) => item.chunk);
}

export function buildGroundedFallbackReply(query, retrievedChunks) {
  const q = query.toLowerCase();

  // Check for unavailable / out-of-scope personal data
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
        "I don't have verified information on that specific topic yet. I can help you explore Niroopa's background, UI/UX projects (HabitBuddy, NEST, BIT Campus Navigation, Refill Kiosk, Music Event App), technical skills, Design Series experience, education at BIT, or contact & resume links!",
      actions: [
        { label: 'Explore Projects', type: 'section', target: 'projects' },
        { label: 'View Skills', type: 'section', target: 'skills' },
      ],
    };
  }

  // Synthesize a concise, natural response from top retrieved chunks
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

  // If no LLM API key is configured, return the strictly grounded RAG response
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
1. NEVER invent qualifications, employment dates, awards, certifications, GPA, metrics, or project outcomes.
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
