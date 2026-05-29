export const detectorRules = {
  suspiciousDomains: [
    'support-security-login.com',
    'account-verify-secure.net',
    'billing-update-alert.com',
    'secure-payments-review.info',
    'login-confirmation-helpdesk.co',
    'verify-account-now.com',
    'delivery-redelivery-fee.com',
    'career-bonus-offer.org',
  ],
  shortenedDomains: [
    'bit.ly',
    'tinyurl.com',
    't.co',
    'goo.gl',
    'ow.ly',
    'is.gd',
    'cutt.ly',
    'rebrand.ly',
  ],
  keywordRules: [
    {
      title: 'Urgent pressure language',
      terms: ['urgent', 'verify now', 'immediately', 'final warning', 'act now', 'limited time'],
      reason: 'Phishing messages often create pressure so the reader acts before thinking.',
      severity: 'medium',
      score: 12,
    },
    {
      title: 'Account suspension threat',
      terms: ['account suspended', 'account will be closed', 'disable your account', 'locked account'],
      reason: 'Threatening account loss is a common social engineering technique.',
      severity: 'high',
      score: 18,
    },
    {
      title: 'Credential or OTP request',
      terms: ['password', 'otp', 'one time password', 'security code', 'login credentials', 'pin number'],
      reason: 'Legitimate support teams should not ask for passwords, OTPs, or secret codes by email.',
      severity: 'high',
      score: 22,
    },
    {
      title: 'Payment or invoice lure',
      terms: ['invoice attached', 'payment overdue', 'wire transfer', 'bank details', 'refund pending'],
      reason: 'Invoice and payment lures are common in business email compromise attempts.',
      severity: 'medium',
      score: 14,
    },
    {
      title: 'Attachment lure',
      terms: ['open attachment', 'download attachment', '.zip', '.scr', '.exe', 'macro enabled'],
      reason: 'Unexpected attachments are a frequent delivery method for harmful files.',
      severity: 'high',
      score: 18,
    },
    {
      title: 'Too-good-to-be-true offer',
      terms: ['you won', 'cash prize', 'free gift', 'guaranteed reward', 'selected winner'],
      reason: 'Reward lures try to bypass skepticism with excitement and urgency.',
      severity: 'medium',
      score: 13,
    },
    {
      title: 'Spelling or grammar anomaly',
      terms: ['dear costumer', 'kindly verify immediatly', 'recieve', 'sucessfully', 'your account has been temporarly'],
      reason: 'Poor grammar is not proof of phishing, but it is a useful signal when combined with other indicators.',
      severity: 'low',
      score: 8,
    },
  ],
};

export const riskLevelConfig = {
  Low: {
    range: '0-25',
    color: 'text-lime-300',
    bar: 'from-lime-400 to-emerald-300',
    border: 'border-lime-300/40',
  },
  Medium: {
    range: '26-50',
    color: 'text-cyan-300',
    bar: 'from-cyan-400 to-blue-400',
    border: 'border-cyan-300/40',
  },
  High: {
    range: '51-75',
    color: 'text-fuchsia-300',
    bar: 'from-fuchsia-400 to-pink-400',
    border: 'border-fuchsia-300/40',
  },
  Critical: {
    range: '76-100',
    color: 'text-rose-300',
    bar: 'from-rose-500 to-orange-400',
    border: 'border-rose-300/40',
  },
};

export const caseStatuses = [
  'New',
  'Reviewing',
  'Confirmed Phishing',
  'False Positive',
  'Training Example',
];
