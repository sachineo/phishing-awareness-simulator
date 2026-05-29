export const phishingExamples = [
  {
    id: 'ex-001',
    sender: 'Security Desk',
    senderEmail: 'alerts@support-security-login.com',
    subject: 'Urgent: Verify now to avoid account suspension',
    category: 'Password Reset Scam',
    risk: 'Critical',
    body:
      'Dear user, your account will be suspended today. Verify now using this link: https://support-security-login.com/verify. Provide your password and OTP to restore access.',
    redFlags: [
      'Suspicious sender domain',
      'Urgent pressure language',
      'Account suspension threat',
      'Credential or OTP request',
    ],
  },
  {
    id: 'ex-002',
    sender: 'Finance Review Team',
    senderEmail: 'billing@secure-payments-review.info',
    subject: 'Payment overdue - invoice attached',
    category: 'Fake Invoice',
    risk: 'High',
    body:
      'Your payment is overdue. Open attachment Invoice-Review.zip and complete the wire transfer today to avoid penalties.',
    redFlags: ['Payment or invoice lure', 'Attachment lure', 'Urgent pressure language'],
  },
  {
    id: 'ex-003',
    sender: 'Parcel Updates',
    senderEmail: 'notice@delivery-redelivery-fee.com',
    subject: 'Delivery failed: small fee required',
    category: 'Delivery Scam',
    risk: 'High',
    body:
      'We could not deliver your parcel. Pay a small redelivery fee at http://bit.ly/redelivery-fee within 2 hours.',
    redFlags: ['Shortened link', 'Urgent pressure language', 'Suspicious sender domain'],
  },
  {
    id: 'ex-004',
    sender: 'Bank Alert Center',
    senderEmail: 'help@account-verify-secure.net',
    subject: 'Security alert: unusual sign in',
    category: 'Bank Alert Scam',
    risk: 'Critical',
    body:
      'We detected unusual access to your banking profile. Verify your bank details, password, and security code immediately.',
    redFlags: ['Credential or OTP request', 'Urgent pressure language', 'Suspicious sender domain'],
  },
  {
    id: 'ex-005',
    sender: 'Hiring Desk',
    senderEmail: 'jobs@career-bonus-offer.org',
    subject: 'Selected for remote job bonus',
    category: 'Job Offer Scam',
    risk: 'Medium',
    body:
      'You are selected for a remote job bonus. Kindly verify immediatly and share bank details for onboarding.',
    redFlags: ['Too-good-to-be-true offer', 'Spelling or grammar anomaly', 'Payment or invoice lure'],
  },
  {
    id: 'ex-006',
    sender: 'Community Moderator',
    senderEmail: 'updates@community-learning.org',
    subject: 'Monthly security awareness newsletter',
    category: 'Social Media Login Scam',
    risk: 'Low',
    body:
      'This mock safe example shares reminders about strong passwords, reporting suspicious links, and checking sender domains.',
    redFlags: [],
  },
];
