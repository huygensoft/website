/** English-only text. Pages in other languages show it marked as English. */

export const company = {
  legalName: 'Huygensoft Limited',
  number: '17250183',
  nigeriaNumber: '1985124',
  email: 'reach@huygensoft.com',
  registeredOffice: ['Huygensoft Limited', '61 Bridge Street', 'Kington', 'Herefordshire', 'HR5 3DJ', 'United Kingdom'],
  lagosOffice: ['8 Providence Street', 'Lekki Phase I', 'Lagos 105102', 'Nigeria'],
  linkedIn: 'https://www.linkedin.com/company/83504608',
  x: 'https://x.com/huygensoft',
} as const;

export type Project = { title: string; client?: string; when: string; summary: string };

export const projects: Project[] = [
  { title: 'Locker software and remote opening', client: 'PrefixOn, Israel', when: '2021 to 2023', summary: 'A Windows application that runs the lockers, with remote opening, sign-in by text message and a Hebrew interface.' },
  { title: 'Locker kiosk software', client: 'On Q Property Management, United States', when: '2021', summary: 'A Windows application for customers and staff to use existing lockers, followed by a second version with door and temperature alerts.' },
  { title: '3CX call control', when: '2020 to 2021', summary: 'Software that controls calls on a 3CX phone system.' },
  { title: 'Cross-platform mobile app', when: '2020 to 2021', summary: 'A mobile app that runs on different types of phone.' },
  { title: 'Automatic printing', when: '2020', summary: 'A service that prints documents as new information arrives.' },
  { title: 'Windows background program', when: '2020', summary: 'A Windows 10 program that runs in the background and alerts the user when set conditions are met.' },
];

export const work = {
  title: 'Past work',
  body: 'Projects by our founders.',
  seo: { title: 'Past work | Huygensoft', description: 'Locker, phone system, mobile and Windows software projects by the founders of Huygensoft.' },
};

export const ukAddress = 'United Kingdom address';
export const nigeriaOffice = 'Nigeria office';

export const privacyNotice: { title: string; text: string }[] = [
  { title: 'Who we are', text: 'Huygensoft Limited is responsible for the information you send us. For any question, email reach@huygensoft.com.' },
  { title: 'What we collect', text: 'The details you enter in the enquiry form, and basic technical information, such as your IP address, needed to run the website and prevent misuse.' },
  { title: 'Why we use it', text: 'To answer your enquiry and take any steps you ask for before a contract, or because we have a legitimate interest in replying to people who contact us.' },
  { title: 'Who we share it with', text: 'Companies that provide our hosting, database and email. Some may process information outside the United Kingdom, with the protection that UK law requires. We do not sell your details.' },
  { title: 'How long we keep it', text: 'Only for as long as we need it to reply, manage the relationship and meet our legal obligations.' },
  { title: 'Your rights', text: 'You can ask for a copy of your information, or ask us to correct, delete, restrict or transfer it. You can also object to how we use it, or complain to the Information Commissioner’s Office at ico.org.uk.' },
  { title: 'Cookies', text: 'We do not use advertising or analytics cookies. Your browser remembers your language and colour theme.' },
];
