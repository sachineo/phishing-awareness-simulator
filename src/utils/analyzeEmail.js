import { detectorRules } from '../data/detectorRules.js';

const clamp = (value) => Math.min(100, Math.max(0, value));

const unique = (items) => Array.from(new Set(items.filter(Boolean)));

const normalizeDomain = (domain) =>
  String(domain || '')
    .toLowerCase()
    .replace(/^www\./, '')
    .replace(/[),.;\]]+$/g, '');

const getLevel = (score) => {
  if (score <= 25) return 'Low';
  if (score <= 50) return 'Medium';
  if (score <= 75) return 'High';
  return 'Critical';
};

const addFlag = (flags, flag) => {
  if (!flags.some((item) => item.title === flag.title)) {
    flags.push(flag);
  }
};

export const extractUrls = (text) =>
  unique(String(text || '').match(/(?:https?:\/\/|www\.)[^\s<>"']+/gi) || []).map((url) =>
    url.replace(/[!),.;\]]+$/g, ''),
  );

export const extractEmails = (text) =>
  unique(String(text || '').match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) || []).map((email) =>
    email.toLowerCase(),
  );

export const extractDomainFromUrl = (url) => {
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
    return normalizeDomain(parsed.hostname);
  } catch {
    return normalizeDomain(url.replace(/^https?:\/\//, '').split('/')[0]);
  }
};

const extractSenderDomain = (sender) => {
  const email = extractEmails(sender)[0] || sender;
  return normalizeDomain(String(email).split('@')[1] || '');
};

const extractMarkdownMismatch = (body) => {
  const mismatches = [];
  const linkPattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/gi;
  let match = linkPattern.exec(body);

  while (match) {
    const visibleDomain = normalizeDomain(
      (match[1].match(/[a-z0-9.-]+\.[a-z]{2,}/i) || [])[0],
    );
    const actualDomain = extractDomainFromUrl(match[2]);

    if (visibleDomain && actualDomain && visibleDomain !== actualDomain) {
      mismatches.push(`${visibleDomain} -> ${actualDomain}`);
    }

    match = linkPattern.exec(body);
  }

  return mismatches;
};

const analyzeFakeHeaders = (sender, body) => {
  const replyTo = (body.match(/^reply-to:\s*(.+)$/im) || [])[1];
  const returnPath = (body.match(/^return-path:\s*(.+)$/im) || [])[1];
  const senderDomain = extractSenderDomain(sender);
  const headerDomains = [replyTo, returnPath].map(extractSenderDomain).filter(Boolean);

  return headerDomains.filter((domain) => senderDomain && domain !== senderDomain);
};

export const analyzeEmail = ({ sender = '', subject = '', body = '' }) => {
  const combined = `${sender}\n${subject}\n${body}`;
  const lowerCombined = combined.toLowerCase();
  const flags = [];
  const keywords = [];
  const suspiciousPatterns = [];
  const urls = extractUrls(combined);
  const urlDomains = unique(urls.map(extractDomainFromUrl));
  const senders = extractEmails(combined);
  const senderDomain = extractSenderDomain(sender);
  const emailDomains = senders.map((email) => normalizeDomain(email.split('@')[1]));
  const domains = unique([senderDomain, ...emailDomains, ...urlDomains]);
  let score = 0;

  detectorRules.keywordRules.forEach((rule) => {
    const matchedTerms = rule.terms.filter((term) => lowerCombined.includes(term.toLowerCase()));

    if (matchedTerms.length) {
      score += rule.score;
      keywords.push(...matchedTerms);
      suspiciousPatterns.push(rule.title);
      addFlag(flags, {
        title: rule.title,
        reason: rule.reason,
        severity: rule.severity,
      });
    }
  });

  const suspiciousDomains = domains.filter((domain) =>
    detectorRules.suspiciousDomains.includes(domain),
  );

  if (suspiciousDomains.length) {
    score += 24;
    suspiciousPatterns.push('Suspicious domain match');
    addFlag(flags, {
      title: 'Suspicious sender or link domain',
      reason: `The sample contains known training-risk domains: ${suspiciousDomains.join(', ')}.`,
      severity: 'high',
    });
  }

  const hyphenHeavyDomains = domains.filter((domain) => (domain.match(/-/g) || []).length >= 2);

  if (hyphenHeavyDomains.length) {
    score += 9;
    suspiciousPatterns.push('Hyphen-heavy domain');
    addFlag(flags, {
      title: 'Unusual domain structure',
      reason: 'Multiple hyphens in a domain can be used to imitate official services.',
      severity: 'medium',
    });
  }

  const shortLinks = urlDomains.filter((domain) => detectorRules.shortenedDomains.includes(domain));

  if (shortLinks.length) {
    score += 14;
    suspiciousPatterns.push('Shortened URL');
    addFlag(flags, {
      title: 'Shortened link',
      reason: 'Shortened URLs hide the final destination and should be expanded safely before visiting.',
      severity: 'medium',
    });
  }

  const headerMismatches = analyzeFakeHeaders(sender, body);

  if (headerMismatches.length) {
    score += 16;
    suspiciousPatterns.push('Header mismatch');
    addFlag(flags, {
      title: 'Reply-To or Return-Path mismatch',
      reason: `The visible sender differs from header domains: ${headerMismatches.join(', ')}.`,
      severity: 'high',
    });
  }

  const linkMismatches = extractMarkdownMismatch(body);

  if (linkMismatches.length) {
    score += 18;
    suspiciousPatterns.push('Mismatched link text');
    addFlag(flags, {
      title: 'Mismatched link text',
      reason: `Visible link text points somewhere else: ${linkMismatches.join(', ')}.`,
      severity: 'high',
    });
  }

  const exclamationCount = (combined.match(/!/g) || []).length;

  if (exclamationCount >= 4) {
    score += 7;
    suspiciousPatterns.push('Excessive punctuation');
    addFlag(flags, {
      title: 'Excessive exclamation marks',
      reason: 'Excessive punctuation can be a pressure tactic in suspicious messages.',
      severity: 'low',
    });
  }

  if (urls.length >= 3) {
    score += 6;
    suspiciousPatterns.push('Multiple external links');
    addFlag(flags, {
      title: 'Multiple links',
      reason: 'Several links in a short message can increase investigation priority.',
      severity: 'low',
    });
  }

  score = clamp(score);
  const level = getLevel(score);
  const verdict =
    score >= 51
      ? 'Likely Phishing'
      : score >= 26
        ? 'Needs Review'
        : 'Looks Safe';

  const advice = [
    'Do not open unexpected links or attachments.',
    'Verify the sender through an official channel.',
    'Report suspicious samples to the security or training team.',
  ];

  if (score >= 76) {
    advice.unshift('Treat this sample as critical until verified by a trusted analyst.');
  }

  if (!flags.length) {
    advice.push('No strong red flags were detected, but users should still verify unusual requests.');
  }

  return {
    score,
    level,
    flags,
    verdict,
    advice,
    indicators: {
      senders,
      domains,
      urls,
      keywords: unique(keywords),
      suspiciousPatterns: unique(suspiciousPatterns),
    },
  };
};
