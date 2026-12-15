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

export type Project = {
  title: string;
  client?: string;
  summary: string;
  need?: string;
  built?: string[];
  technology?: string;
};

export const projects: Project[] = [
  {
    title: 'Locker system with remote opening',
    client: 'PrefixOn, Israel',
    summary: 'Software that runs the client’s lockers, checks each customer’s code with their server and lets staff open doors remotely, with a Hebrew interface.',
    need: 'The lockers could only be controlled through the manufacturer’s programming library. The client needed software for customers at the locker and a way for staff to open doors from anywhere.',
    built: [
      'A Windows application where customers enter their code. The code is checked with the client’s server before the right door opens.',
      'Door control through the manufacturer’s library, with open and close commands for each door.',
      'An online service (API) that lets staff open lockers remotely.',
      'A Hebrew interface for customers.',
    ],
    technology: 'C#, .NET, Windows Forms, ASP.NET Core',
  },
  {
    title: 'Parcel locker kiosk software, two versions',
    client: 'On Q Property Management, United States',
    summary: 'Secure kiosk software for parcel lockers, linked to the client’s online system, followed by encrypted QR unlock codes and alerts for doors left open and high temperatures.',
    need: 'The client had parcel lockers with a built-in Windows 10 computer but only a hardware test program. They needed software their customers and staff could use, connected to their own online system, without exposing Windows.',
    built: [
      'Version 1: a kiosk application for customers and staff that locks down Windows, checks access codes with the client’s online service and opens the right door.',
      'An installer for Windows 10, with source code delivered to the client’s Git repository and tested remotely on their lockers.',
      'Version 2: time-limited QR unlock codes, encrypted with AES-256 and checked on the locker itself, so a door can open even if the online service cannot be reached.',
      'Monitoring that alerts the client’s system when a door is left open or the temperature rises too high, with limits set in a configuration file.',
    ],
    technology: 'C#, .NET, Windows 10, AES-256 encryption, REST API integration, MSI installer',
  },
  { title: '3CX call control', summary: 'Software that controls calls on a 3CX phone system.' },
  { title: 'Cross-platform mobile app', summary: 'A mobile app that runs on different types of phone.' },
];

export const work = {
  title: 'Past work',
  body: 'Our founders have built locker, kiosk and business software since 2020. Huygensoft has been registered in Nigeria since 2022 and in the United Kingdom since 2026.',
  seo: { title: 'Past work | Huygensoft', description: 'Smart locker and parcel locker software projects by the founders of Huygensoft: kiosk software, remote opening, encrypted QR codes and monitoring.' },
};

export const lockerQuestions = {
  title: 'Questions buyers ask',
  items: [
    { question: 'What happens if the internet connection drops?', answer: 'Where a project needs it, the software on the locker keeps working offline: it checks access codes itself and stores what happened, then sends the records when the connection returns. We agree how each system should behave offline before we build it.' },
    { question: 'Who owns the code?', answer: 'Ownership is set out in the written agreement before work starts. Normally you own the code we write for your project once it has been paid for.' },
    { question: 'How is the system kept secure?', answer: 'Connections are encrypted, access codes can expire or be used once, staff see only what their role allows, and every action is recorded.' },
    { question: 'Which hardware do you work with?', answer: 'We write software for the controller boards that open locks and read sensors, usually connected by USB, serial cable or a local network. If you already have lockers, send us the controller documentation and we will tell you what is possible.' },
    { question: 'What happens after launch?', answer: 'Support is agreed in the proposal: fixing faults, updates and changes. We do not offer a 24-hour service.' },
    { question: 'Can we see a demo or speak to a past client?', answer: 'We can show examples of earlier work on a call. References depend on each client agreeing, so we arrange them case by case.' },
  ],
};

export const phoneGuide = {
  path: '/en/guides/unlock-lockers-by-phone',
  title: 'Opening lockers by phone: with an app or without',
  updated: 'Updated December 2026',
  intro: 'There are several ways to let people open a locker with their phone. This guide compares them on iPhone and Android, so you can choose what suits your lockers and the people who use them. It describes the technology in general, not a particular product.',
  seo: { title: 'Opening lockers by phone: app, QR, Bluetooth or NFC | Huygensoft', description: 'How people can open smart lockers with a phone, with or without an app: codes, links, QR codes, Bluetooth and NFC on iPhone and Android compared.' },
  answers: {
    title: 'Short answers',
    items: [
      { question: 'Can people open a locker without installing an app?', answer: 'Yes. They can type a one-time code on the locker, show a QR code to its scanner, or open a link in a text message or email. A link or a scanned QR code on the locker needs the locker to be online.' },
      { question: 'Can an iPhone open a locker by NFC?', answer: 'An iPhone app can read an NFC tag on the locker. Using the iPhone itself as a contactless key needs Apple’s approval and a commercial agreement with Apple, available since iOS 18.1 in some countries, including the UK and the US. Safari cannot use NFC.' },
      { question: 'Can an Android phone open a locker by NFC?', answer: 'Yes. Android apps can read NFC tags and can act like an access card. Chrome on Android can also read NFC tags from a web page.' },
      { question: 'Can a locker open when it has no internet connection?', answer: 'Yes, if the locker can check the code itself, or if a phone app has received a signed permission in advance and connects by Bluetooth or NFC.' },
    ],
  },
  sections: [
    { title: 'With an app or without', paragraphs: [
      'An app can keep people signed in, tell them when something is ready to collect, and talk to the locker over Bluetooth or NFC. But people have to install it first, and many will not do that for a single collection.',
      'Without an app, people use a code, a QR code or a link sent by text message or email. Many systems offer both: an app for regular users and a code or link for everyone else.',
    ] },
    { title: 'Codes and links', paragraphs: [
      'The person receives a one-time code or a link. They type the code on the locker’s screen or keypad, or open the link and press a button, and the locker opens. This works on any phone.',
      'A code can be checked by the locker itself, so it also works when the locker is offline. A link sends the request through the online service, so the locker must be connected when the door opens.',
    ] },
    { title: 'QR codes', paragraphs: [
      'There are two ways to use a QR code. The locker can have a scanner that reads a code shown on the person’s phone, which works like a typed code. Or the person can scan a code printed on the locker with their phone camera, which opens a web page with an unlock button.',
      'The first needs a scanner in the locker. The second needs no extra hardware, but the locker must be online.',
    ] },
    { title: 'Bluetooth', paragraphs: [
      'An app on the phone talks directly to a Bluetooth module in the locker. If the app has received a signed permission in advance, the door can open even when the locker has no internet connection.',
      'On iPhone this needs an app, because Safari does not support Web Bluetooth. On Android, Chrome supports Web Bluetooth, so a web page can also be used.',
    ] },
    { title: 'NFC', paragraphs: [
      'The person holds their phone against a reader on the locker. There are two approaches: the phone reads a tag on the locker, or the phone acts like an access card that the locker’s reader accepts.',
      'On Android, apps can read NFC tags and can act like an access card, and Chrome lets a web page read NFC tags. On iPhone, apps can read NFC tags, but Safari does not support Web NFC.',
      'Since iOS 18.1, Apple lets developers in some countries, including the UK and the US, use the iPhone as a contactless card or key in their own apps. This needs a commercial agreement with Apple and its approval. An App Clip, a small part of an iPhone app, can also be opened from an NFC tag or a QR code without installing the full app.',
    ] },
  ],
  table: {
    caption: 'The options compared',
    headings: ['Method', 'App needed?', 'iPhone', 'Android', 'Locker must be online?'],
    rows: [
      ['Code typed on the locker', 'No', 'Yes', 'Yes', 'No'],
      ['Link in a text message or email', 'No', 'Yes', 'Yes', 'Yes'],
      ['QR code on the phone, read by the locker', 'No', 'Yes', 'Yes', 'No'],
      ['QR code on the locker, scanned by the phone', 'No', 'Yes', 'Yes', 'Yes'],
      ['Bluetooth', 'On iPhone', 'App only', 'App or Chrome', 'Not always'],
      ['NFC tag read by the phone', 'On iPhone', 'App only', 'App or Chrome', 'Usually'],
      ['Phone used as an NFC card', 'Yes', 'App approved by Apple', 'App', 'Not always'],
    ],
  },
  choosing: {
    title: 'Choosing an approach',
    items: [
      'For occasional users, such as parcel collection: a code or a link, with a QR code as an option.',
      'For regular users, such as staff or residents: an app using Bluetooth or NFC.',
      'Where the connection is unreliable: codes checked on the locker, or Bluetooth with permissions sent in advance.',
      'Always keep another way in, such as a code, for when a phone battery is flat or the app is not installed.',
    ],
  },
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
