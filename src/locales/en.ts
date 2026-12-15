import type { Translation } from '../content';

const english: Translation = {
  nav: { home: 'Home', services: 'Services', company: 'About', contact: 'Contact', language: 'Language', theme: 'Colour theme', openMenu: 'Open menu', closeMenu: 'Close menu', primaryNavigation: 'Primary navigation', skipToContent: 'Skip to content', light: 'Use light theme', dark: 'Use dark theme' },
  common: { getInTouch: 'Tell us about your project', exploreServices: 'See our services', viewServices: 'View all services', backHome: 'Back to home', companyNumber: 'Company number', registeredIn: 'Registered in England and Wales', registeredOffice: 'Registered office', },
  home: {
    title: 'Software for lockers, kiosks and connected equipment',
    body: 'Huygensoft builds bespoke smart locker and kiosk platforms: the software on the locker, controller integration, mobile apps and a locker management website, as your own system rather than a locker maker’s platform. We are a UK company and work with clients in any country.',
    servicesEyebrow: 'What we do',
    stepsEyebrow: 'How a project runs',
    steps: [
      { title: 'Tell us what you need', copy: 'A short message is enough.' },
      { title: 'Agree a proposal', copy: 'We set out the scope, price and timing.' },
      { title: 'See it work', copy: 'We build in stages, so you can see progress and give feedback.' },
    ],
  },
  services: {
    title: 'Services',
    body: 'We write software for equipment, phone systems and the everyday programs a business relies on.',
    closingTitle: 'Have a project in mind?',
    closingBody: 'Tell us what you need.',
  },
  company: {
    title: 'About Huygensoft',
    body: 'Huygensoft is led by its founders, who have built software for lockers, kiosks and businesses since 2020. We have companies in Nigeria, since 2022, and the United Kingdom, since 2026.',
    legalTitle: 'Company information',
  },
  contact: {
    title: 'Tell us about your project',
    body: 'Tell us what you have and what you would like it to do.',
    formTitle: 'Your enquiry', name: 'Name', email: 'Email', organisation: 'Company (optional)', phone: 'Phone (optional)', topic: 'What is it about? (optional)', message: 'Your project', privacy: 'I have read the privacy notice.', submit: 'Send enquiry', sending: 'Sending…', successTitle: 'Thank you. We have your enquiry.', successBody: 'We will reply to the email address you gave.', contactDetails: 'Contact details', selectTopic: 'Choose a topic',
    topics: ['Lockers, kiosks or other equipment', 'Mobile or online system', 'Phone system (3CX)', 'Updating existing software', 'Something else'],
    errors: { name: 'Please enter your name (at least two characters).', email: 'Please enter a valid email address.', message: 'Please add a little more detail (at least 20 characters).', privacy: 'Please confirm that you have read the privacy notice.', configuration: 'The form is not available at the moment. Please email reach@huygensoft.com.', rate_limit: 'Please wait a moment before sending another enquiry.', unavailable: 'The form is not available at the moment. Please try again shortly or email reach@huygensoft.com.', generic: 'We could not send your enquiry. Please try again or email reach@huygensoft.com.' },
  },
  privacy: { title: 'Privacy notice', intro: 'How Huygensoft Limited handles information from this website.', collectionTitle: 'What we collect', collectionBody: 'The details you choose to provide: your name, email, company, phone number, topic and message.', useTitle: 'Why we use it', useBody: 'To understand and reply to your enquiry, and to keep an appropriate record of that conversation.', retentionTitle: 'How long we keep it', retentionBody: 'Only for as long as we need to reply, manage the relationship and meet our legal obligations.', contactTitle: 'Your questions', contactBody: 'Contact reach@huygensoft.com about privacy or your information.' },
  footer: { line: 'Software for lockers, kiosks and connected equipment.', legal: 'Huygensoft Limited · Company No. 17250183', privacy: 'Privacy notice', companyLink: 'Company information' },
  seo: {
    home: { title: 'Huygensoft | Bespoke smart locker and kiosk software, UK', description: 'UK software development company building bespoke smart locker and kiosk software: control software, mobile apps and management websites, for any country.' },
    services: { title: 'Services | Huygensoft', description: 'Locker and kiosk software, online systems and databases, 3CX phone system integration, and updates to older Windows software.' },
    company: { title: 'About | Huygensoft', description: 'Huygensoft builds software for lockers, kiosks and connected equipment, with companies in the United Kingdom and Nigeria.' },
    contact: { title: 'Contact | Huygensoft', description: 'Tell Huygensoft about your locker, kiosk, equipment or software project. Email reach@huygensoft.com or use the enquiry form.' },
    privacy: { title: 'Privacy notice | Huygensoft', description: 'How Huygensoft Limited handles information sent through its website and contact form.' },
  },
};

export default english;
