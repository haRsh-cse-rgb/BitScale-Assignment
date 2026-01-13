// app/grid/sampleData.ts

export type GridRow = {
  id: number;
  name: string;
  lastUpdated: string;
  company: string;
  companyLogoUrl: string;
  companyWebsite: string;
  linkedinUrl: string;
  emailStatus: string;
  statusType: 'success' | 'warning' | '';

  email: string;
  icp: 'ICP' | 'NON - ICP';
  emailWaterfall: string;
  derivedEmail: string;
  enrichCompany: string;
  phoneWaterfall: string;
  linkScraper1: string;
  linkScraper2: string;
};

const time = 'Oct 12, 2024 at 14:08 PM';

export const sampleData: GridRow[] = [
  {
    id: 1,
    name: 'Mike Braham',
    lastUpdated: time,
    company: 'Google',
    companyLogoUrl: 'https://static.dezeen.com/uploads/2025/05/sq-google-g-logo-update_dezeen_2364_col_0.jpg',
    companyWebsite: 'https://www.example.com',
    linkedinUrl: 'https://www.linkedin.com/company/google',
    emailStatus: 'Email Found',
    statusType: 'success',

    email: 'contact@google.com',
    icp: 'ICP',
    emailWaterfall: 'Email Found',
    derivedEmail: 'contact@google.com',
    enrichCompany: 'Google Evaluation - Account',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 2,
    name: 'Alex Johnson',
    lastUpdated: time,
    company: 'Amazon',
    companyLogoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuToWnTfbXx-gGh9zn2Tv_OvBEXQtLEGYM5Q&s',
    companyWebsite: 'https://www.sample.com',
    linkedinUrl: 'https://www.linkedin.com/company/amazon',
    emailStatus: ' No Email',
    statusType: 'success',

    email: 'contact@amazon.com',
    icp: 'ICP',
    emailWaterfall: 'Email Found',
    derivedEmail: 'contact@amazon.com',
    enrichCompany: 'Amazon Evaluation - Account',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 3,
    name: 'Sarah Thompson',
    lastUpdated: time,
    company: 'LinkedIn',
    companyLogoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLYglJ5cooESw4EEKVpBAtJQtGC4qYb9Os_Q&s',
    companyWebsite: 'https://www.testsite.com',
    linkedinUrl: 'https://www.linkedin.com/company/linkedin',
    emailStatus: 'Run condition not met',
    statusType: 'warning',

    email: '',
    icp: 'NON - ICP',
    emailWaterfall: 'Run condition not met',
    derivedEmail: '',
    enrichCompany: 'An error occurred. Try again',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 4,
    name: 'David Lee',
    lastUpdated: time,
    company: 'Microsoft',
    companyLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png',
    companyWebsite: 'https://www.demo.com',
    linkedinUrl: 'https://www.linkedin.com/company/microsoft',
    emailStatus: 'Run condition not met',
    statusType: 'warning',

    email: '',
    icp: 'NON - ICP',
    emailWaterfall: 'Run condition not met',
    derivedEmail: '',
    enrichCompany: 'An error occurred. Try again',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 5,
    name: 'Emily Carter',
    lastUpdated: time,
    company: 'TED',
    companyLogoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtzmTh8WpJjt8X15_TQT3aJAMSrJg8gBv_1g&s',
    companyWebsite: 'https://www.siteexample.com',
    linkedinUrl: 'https://www.linkedin.com/company/ted',
    emailStatus: 'Email Found',
    statusType: 'success',

    email: 'info@ted.com',
    icp: 'ICP',
    emailWaterfall: 'Email Found',
    derivedEmail: 'info@ted.com',
    enrichCompany: 'TED Evaluation - Account',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 6,
    name: 'James Smith',
    lastUpdated: time,
    company: 'Unilever',
    companyLogoUrl: 'https://i.pinimg.com/564x/63/73/a2/6373a27fc967248faf8ba9ac82041a97.jpg',
    companyWebsite: 'https://www.webpage.com',
    linkedinUrl: 'https://www.linkedin.com/company/unilever',
    emailStatus: 'Email Found',
    statusType: 'success',

    email: 'support@unilever.com',
    icp: 'ICP',
    emailWaterfall: 'Email Found',
    derivedEmail: 'support@unilever.com',
    enrichCompany: 'Unilever Evaluation - Account',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 7,
    name: 'Laura White',
    lastUpdated: time,
    company: 'Apple',
    companyLogoUrl: 'https://i.pinimg.com/736x/60/6b/c0/606bc0717982547e555a514b479365a0.jpg',
    companyWebsite: 'https://www.mywebsite.com',
    linkedinUrl: 'https://www.linkedin.com/company/apple',
    emailStatus: 'Run condition not met',
    statusType: 'warning',

    email: '',
    icp: 'NON - ICP',
    emailWaterfall: 'Run condition not met',
    derivedEmail: '',
    enrichCompany: 'An error occurred. Try again',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 8,
    name: 'Chris Brown',
    lastUpdated: time,
    company: 'Google',
    companyLogoUrl: 'https://static.dezeen.com/uploads/2025/05/sq-google-g-logo-update_dezeen_2364_col_0.jpg',
    companyWebsite: 'https://www.newsite.com',
    linkedinUrl: 'https://www.linkedin.com/company/google',
    emailStatus: 'Run condition not met',
    statusType: 'warning',

    email: '',
    icp: 'NON - ICP',
    emailWaterfall: 'Run condition not met',
    derivedEmail: '',
    enrichCompany: 'An error occurred. Try again',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 9,
    name: 'Jessica Green',
    lastUpdated: time,
    company: 'Unilever',
    companyLogoUrl: 'https://i.pinimg.com/564x/63/73/a2/6373a27fc967248faf8ba9ac82041a97.jpg',
    companyWebsite: 'https://www.uniqueurl.com',
    linkedinUrl: 'https://www.linkedin.com/company/unilever',
    emailStatus: 'Email Found',
    statusType: 'success',

    email: 'info@unilever.com',
    icp: 'ICP',
    emailWaterfall: 'Email Found',
    derivedEmail: 'info@unilever.com',
    enrichCompany: 'Unilever Evaluation - Account',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
  {
    id: 10,
    name: 'Daniel Harris',
    lastUpdated: time,
    company: 'Microsoft',
    companyLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png',
    companyWebsite: 'https://www.originalsite.com',
    linkedinUrl: 'https://www.linkedin.com/company/microsoft',
    emailStatus: 'Email Found',
    statusType: 'success',

    email: 'hello@microsoft.com',
    icp: 'ICP',
    emailWaterfall: 'Email Found',
    derivedEmail: 'hello@microsoft.com',
    enrichCompany: 'Microsoft Evaluation - Account',
    phoneWaterfall: 'Your credits are exhausted. Please upgrade',
    linkScraper1: 'Access Denied',
    linkScraper2: '',
  },
];
