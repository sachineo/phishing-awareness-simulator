const STORAGE_KEY = 'phishing-awareness-ioc-cases';

const safeParse = (value) => {
  try {
    return JSON.parse(value) || [];
  } catch {
    return [];
  }
};

const getStorage = () => {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage;
};

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `case-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const getCases = () => {
  const storage = getStorage();

  if (!storage) {
    return [];
  }

  return safeParse(storage.getItem(STORAGE_KEY));
};

const writeCases = (cases) => {
  const storage = getStorage();

  if (!storage) {
    return cases;
  }

  storage.setItem(STORAGE_KEY, JSON.stringify(cases));
  return cases;
};

export const saveCase = (caseData) => {
  const cases = getCases();
  const newCase = {
    id: createId(),
    status: 'New',
    notes: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...caseData,
  };

  writeCases([newCase, ...cases]);
  return newCase;
};

export const updateCase = (id, updates) => {
  const cases = getCases();
  const updatedCases = cases.map((item) =>
    item.id === id
      ? {
          ...item,
          ...updates,
          updatedAt: new Date().toISOString(),
        }
      : item,
  );

  writeCases(updatedCases);
  return updatedCases.find((item) => item.id === id);
};

export const deleteCase = (id) => {
  const cases = getCases().filter((item) => item.id !== id);
  writeCases(cases);
  return cases;
};

const toCsv = (cases) => {
  const headers = ['Case ID', 'Status', 'Level', 'Score', 'Sender', 'Subject', 'Domains', 'URLs', 'Created At'];
  const rows = cases.map((item) => [
    item.id,
    item.status,
    item.level,
    item.score,
    item.sender,
    item.subject,
    (item.indicators?.domains || []).join(' | '),
    (item.indicators?.urls || []).join(' | '),
    item.createdAt,
  ]);

  return [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
    .join('\n');
};

export const exportCases = (format = 'json', cases = getCases()) => {
  if (format === 'csv') {
    return {
      filename: 'phishing_ioc_cases.csv',
      mimeType: 'text/csv;charset=utf-8;',
      content: toCsv(cases),
    };
  }

  return {
    filename: 'phishing_ioc_cases.json',
    mimeType: 'application/json;charset=utf-8;',
    content: JSON.stringify(cases, null, 2),
  };
};
