export const dashboardStats = [
  { label: 'Total Trainees', value: '1,284', tone: 'cyan' },
  { label: 'Average Quiz Score', value: '82%', tone: 'lime' },
  { label: 'Emails Analyzed', value: '4,719', tone: 'violet' },
  { label: 'High-Risk Detected', value: '326', tone: 'rose' },
  { label: 'Completion Rate', value: '91%', tone: 'blue' },
];

export const scoreTrend = [
  { week: 'W1', score: 62 },
  { week: 'W2', score: 68 },
  { week: 'W3', score: 74 },
  { week: 'W4', score: 79 },
  { week: 'W5', score: 82 },
  { week: 'W6', score: 88 },
];

export const categoryBreakdown = [
  { name: 'Password Reset', value: 30 },
  { name: 'Fake Invoice', value: 24 },
  { name: 'Delivery Scam', value: 18 },
  { name: 'Bank Alert', value: 16 },
  { name: 'Job Offer', value: 12 },
];

export const completionStatus = [
  { name: 'Completed', value: 91 },
  { name: 'In Progress', value: 7 },
  { name: 'Not Started', value: 2 },
];

export const recentActivity = [
  { trainee: 'Asha R.', action: 'Completed quiz', score: '90%', time: '08:45' },
  { trainee: 'Vikram S.', action: 'Analyzed sample email', score: 'High risk', time: '09:12' },
  { trainee: 'Meera K.', action: 'Saved training case', score: 'Critical', time: '10:04' },
  { trainee: 'Rahul P.', action: 'Reviewed red flags', score: 'Medium risk', time: '11:27' },
];

export const missedRedFlags = [
  { flag: 'Mismatched link text', misses: 38 },
  { flag: 'Credential or OTP request', misses: 27 },
  { flag: 'Suspicious sender domain', misses: 23 },
  { flag: 'Shortened link', misses: 19 },
];

export const difficultQuestions = [
  { question: 'Delivery fee lure', incorrect: '31%' },
  { question: 'Fake invoice attachment', incorrect: '28%' },
  { question: 'Bank security code request', incorrect: '24%' },
];
