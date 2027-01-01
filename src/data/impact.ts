import type { ImpactInitiative } from './types';

// Strictly verified, real-world social impact, sustainability, and NGO work
export const IMPACT_INITIATIVES: ImpactInitiative[] = [
  {
    id: 'impact-ulavan-connect',
    category: 'Agri-Tech · Zero Hunger',
    title: 'Ulavan Connect',
    organization: 'Tech for Good 2026 (Team of 3)',
    metric: '1st / 23',
    metricLabel: 'Most Deployable Project',
    summary:
      'WhatsApp-based AI assistant helping Tamil turmeric farmers verify trader offers against official government AGMARKNET mandi rates in real time.',
    outcome:
      'Includes a 30-day offline backup price cache so rural farmers stay informed even when external market APIs are unavailable.',
    repoUrl: 'https://github.com/arjunpv1312/ulavan-connect-portfolio',
  },
  {
    id: 'impact-inamigos',
    category: 'NGO · CSR-1 Registered',
    title: 'InAmigos Foundation',
    organization: 'Web Dev & Content Writing Internships',
    metric: '2 Roles',
    metricLabel: 'Completed Internships',
    summary:
      'Built a responsive NGO awareness website highlighting education, empowerment, environment, and community support alongside completed AI content writing work.',
    outcome:
      'Delivered public-facing digital outreach supporting volunteering and donation awareness for a CSR-1 / 80G registered non-profit.',
    repoUrl: 'https://github.com/arjunpv1312/NGO-AWARENESS-WEBPAGE',
    proofId: 'inamigos-writing-cert',
  },
  {
    id: 'impact-ecotrack',
    category: 'Climate & Sustainability',
    title: 'EcoTrack Carbon Platform',
    organization: 'PromptWars Virtual · Challenge 3',
    metric: '16 Actions',
    metricLabel: 'Guided Carbon Steps',
    summary:
      'Privacy-first 4-step carbon footprint calculator (Transport, Home Energy, Diet & Shopping) scoring household habits from A+ to F with personalised reduction tips.',
    outcome:
      'Built with full ARIA accessibility, keyboard navigation, and client-side computation so personal usage data never leaves the browser.',
    liveUrl: 'https://ecotrack-carbon-platform.vercel.app',
    repoUrl: 'https://github.com/arjunpv1312/ecotrack-carbon-platform',
    proofId: 'promptwars-top400',
  },
  {
    id: 'impact-igen-greenday',
    category: 'SDG 17 · Sustainability',
    title: 'IGEN GREENDAY 2024',
    organization: 'Green Pledge Recognition',
    metric: 'SDG 17',
    metricLabel: 'Sustainability Pledge',
    summary:
      'Recognized participant contributing to environmental awareness and collective sustainability commitments aligned with UN Sustainable Development Goal 17.',
    outcome:
      'Documented campus sustainability pledge alongside ongoing climate-tech software builds.',
    proofId: 'igen-greenday',
  },
  {
    id: 'impact-mentorship',
    category: 'Community Education',
    title: 'Campus Mentoring & Peer Learning',
    organization: 'GeeksforGeeks & Google Student Ambassador',
    metric: '6 Months',
    metricLabel: 'GfG Campus Tenure',
    summary:
      'Guided peers through technical resources, DSA practice, and Generative AI workflows during a 6-month GeeksforGeeks Campus Mantri tenure and Semester 1 of the Google Student Ambassador program.',
    outcome:
      'Earned a formal Letter of Recommendation from GeeksforGeeks and completed Semester 1 certification under Team Gemini.',
    proofId: 'gsa-sem1',
  },
];
