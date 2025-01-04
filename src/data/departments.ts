export interface Department {
  id: string;
  name: string;
  category: string;
}

export const departmentCategories = [
  'Administration and Governance',
  'Public Services',
  'Law Enforcement',
  'Social Services',
  'Finance and Revenue',
  'Transportation and Communication',
  'Environment and Resources',
  'Immigration and Aviation'
] as const;

export const departments: Department[] = [
  // Administration and Governance
  { id: 'public-admin', name: 'Public Administration Department', category: 'Administration and Governance' },
  { id: 'law-justice', name: 'Law and Justice Affairs', category: 'Administration and Governance' },
  { id: 'local-govt', name: 'Local Government and Rural Development', category: 'Administration and Governance' },
  { id: 'pmo', name: 'Prime Minister\'s Office', category: 'Administration and Governance' },

  // Public Services
  { id: 'health', name: 'Health Services', category: 'Public Services' },
  { id: 'education', name: 'Education Department', category: 'Public Services' },
  { id: 'power', name: 'Electricity and Power Division', category: 'Public Services' },
  { id: 'water', name: 'Water and Sanitation', category: 'Public Services' },
  { id: 'roads', name: 'Roads and Highways', category: 'Public Services' },
  { id: 'housing', name: 'Housing and Public Works', category: 'Public Services' },

  // Law Enforcement
  { id: 'police', name: 'Police Department', category: 'Law Enforcement' },
  { id: 'fire', name: 'Fire Service and Civil Defense', category: 'Law Enforcement' },
  { id: 'bgb', name: 'Border Guard Bangladesh (BGB)', category: 'Law Enforcement' },
  { id: 'acc', name: 'Anti-Corruption Commission', category: 'Law Enforcement' },

  // Social Services
  { id: 'social', name: 'Social Welfare', category: 'Social Services' },
  { id: 'women', name: 'Women and Children Affairs', category: 'Social Services' },
  { id: 'youth', name: 'Youth Development', category: 'Social Services' },
  { id: 'labor', name: 'Labor and Employment', category: 'Social Services' },
  { id: 'disaster', name: 'Disaster Management and Relief', category: 'Social Services' },

  // Finance and Revenue
  { id: 'tax', name: 'Taxation (NBR - National Board of Revenue)', category: 'Finance and Revenue' },
  { id: 'banking', name: 'Banking and Financial Institutions', category: 'Finance and Revenue' },
  { id: 'microfinance', name: 'Microfinance and Cooperatives', category: 'Finance and Revenue' },

  // Transportation and Communication
  { id: 'transport', name: 'Transportation (Railways, Public Buses)', category: 'Transportation and Communication' },
  { id: 'telecom', name: 'Telecommunication and ICT', category: 'Transportation and Communication' },
  { id: 'shipping', name: 'Shipping and Ports Authority', category: 'Transportation and Communication' },

  // Environment and Resources
  { id: 'environment', name: 'Environment and Climate Change', category: 'Environment and Resources' },
  { id: 'forest', name: 'Forests and Wildlife Conservation', category: 'Environment and Resources' },
  { id: 'agriculture', name: 'Agriculture', category: 'Environment and Resources' },
  { id: 'fisheries', name: 'Fisheries and Livestock', category: 'Environment and Resources' },
  { id: 'energy', name: 'Energy and Mineral Resources', category: 'Environment and Resources' },

  // Immigration and Aviation
  { id: 'passport', name: 'Passport and Immigration', category: 'Immigration and Aviation' },
  { id: 'aviation', name: 'Civil Aviation Authority', category: 'Immigration and Aviation' },
  { id: 'post', name: 'Post and Courier Services', category: 'Immigration and Aviation' },
];