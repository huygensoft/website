import type { IllustrationName } from '../components/Illustrations';

export type ServiceCategoryId = 'locker' | 'enterprise' | '3cx' | 'modernization' | 'specialized';

export type ServiceCategory = { id: ServiceCategoryId; title: string; summary: string };

export type Service = {
  category: ServiceCategoryId;
  /** Public address. Do not change it without adding a redirect in firebase.json. */
  slug: string;
  title: string;
  summary: string;
  includes: string[];
  /** Search-engine title, when it should say more than the heading. */
  seoTitle?: string;
  illustration?: IllustrationName;
};

export const serviceCategories: ServiceCategory[] = [
  { id: 'locker', title: 'Smart lockers, kiosks and equipment', summary: 'Bespoke locker systems built as your own platform: software on the locker, controller integration, remote control, locker management and mobile apps.' },
  { id: 'enterprise', title: 'Online systems and databases', summary: 'The servers, databases and programs behind a product or business.' },
  { id: '3cx', title: '3CX phone systems', summary: 'Links between a 3CX phone system and the other software a business uses.' },
  { id: 'modernization', title: 'Updating older software', summary: 'Moving software a business depends on to current, supported technology.' },
  { id: 'specialized', title: 'Windows software and integration', summary: 'Windows programs, installers and links to equipment or older code.' },
];

export const services: Service[] = [
  {
    category: 'locker', slug: 'locker-desktop-application', title: 'Smart locker and kiosk software', seoTitle: 'Bespoke smart locker and kiosk software', illustration: 'lockerBank',
    summary: 'A Windows application that runs on the smart locker or kiosk, controls its hardware and can keep working if the connection drops.',
    includes: ['Touchscreen interface for customers and staff', 'Control of locks, screens, scanners and sensors', 'Automatic restart and software updates'],
  },
  {
    category: 'locker', slug: 'locker-api-services', title: 'Remote locker control and connections', seoTitle: 'Remote smart locker control and APIs', illustration: 'architecture',
    summary: 'A secure service that opens doors, checks access codes and records what happened, from anywhere.',
    includes: ['Remote opening and status checks', 'Access codes and sign-in by text message', 'A record of every action'],
  },
  {
    category: 'locker', slug: 'locker-admin-dashboard', title: 'Locker management website', seoTitle: 'Smart locker management website', illustration: 'dashboard',
    summary: 'A website where your staff can see and manage every locker, door and user.',
    includes: ['The status of each unit and door', 'Alerts, for example when a door is left open', 'Users, access codes and permissions'],
  },
  {
    category: 'locker', slug: 'locker-mobile-application', title: 'Locker mobile apps', seoTitle: 'Smart locker apps for iPhone and Android', illustration: 'phoneUnlock',
    summary: 'Android and iPhone apps that let people open lockers and use the equipment from their phone.',
    includes: ['Notices when something is ready to collect', 'One-time codes and QR codes', 'Unlocking by Bluetooth or NFC'],
  },
  {
    category: 'enterprise', slug: 'secure-financial-apis', title: 'Online services and APIs',
    summary: 'Secure services that let your programs, partners and customers exchange information.',
    includes: ['Sign-in and permissions for each type of user', 'Checks on all information received', 'Documentation for other developers'],
  },
  {
    category: 'enterprise', slug: 'azure-cloud-devops', title: 'Microsoft Azure hosting and releases',
    summary: 'Setting up hosting on Microsoft Azure and a repeatable way to release new versions.',
    includes: ['Automated build and release steps', 'Hosting set up from stored configuration', 'Monitoring and alerts'],
  },
  {
    category: 'enterprise', slug: 'database-optimization', title: 'Database performance',
    summary: 'Finding and fixing slow queries in Oracle, SQL Server and PostgreSQL databases.',
    includes: ['Measurement of the slowest queries', 'Better indexes and table design', 'Changes to the program’s own queries'],
  },
  {
    category: 'enterprise', slug: 'high-performance-desktop-apps', title: 'Windows desktop applications',
    summary: 'Windows programs that process a lot of data, audio or device input while staying responsive.',
    includes: ['Programs that do several tasks at the same time', 'Windows sign-in and permissions', 'Working without an internet connection, then synchronising'],
  },
  {
    category: '3cx', slug: 'custom-3cx-api-development', title: '3CX API development',
    summary: 'Services that let your own software work with a 3CX phone system.',
    includes: ['Making, answering and transferring calls from other software', 'Live call updates', 'Access to call records and recordings'],
  },
  {
    category: '3cx', slug: '3cx-call-flow-designer', title: '3CX call flows',
    summary: 'Call menus and routing built with the 3CX Call Flow Designer.',
    includes: ['Menus and recorded prompts', 'Routing by time, date and holiday', 'Looking up callers in your database'],
  },
  {
    category: '3cx', slug: 'custom-crm-applications', title: '3CX and customer records',
    summary: 'Linking 3CX to your customer database or support system.',
    includes: ['Caller details shown when a call arrives', 'Calling from a customer record', 'Calls recorded against the customer'],
  },
  {
    category: '3cx', slug: 'predictive-power-dialers', title: '3CX outbound dialling',
    summary: 'Software that works through a calling list and connects answered calls to your staff.',
    includes: ['Dialling one after another or ahead of staff availability', 'Control of pace and repeat attempts', 'Call results saved to your customer system'],
  },
  {
    category: '3cx', slug: 'ai-agents-automation', title: '3CX voice assistants',
    summary: 'Automated assistants that handle routine calls and pass the rest to your staff.',
    includes: ['Speech recognition and spoken replies', 'Routing to the right person', 'Information from your customer system'],
  },
  {
    category: 'modernization', slug: 'dotnet-framework-upgrades', title: 'Moving to current .NET',
    summary: 'Moving programs from the older .NET Framework to a supported version of .NET.',
    includes: ['A review of the code and its libraries', 'Replacement of unsupported libraries', 'The move carried out in stages'],
  },
  {
    category: 'modernization', slug: 'winforms-to-wpf-transitions', title: 'New screens for older Windows programs',
    summary: 'Replacing WinForms screens with a modern WPF interface while keeping the working parts.',
    includes: ['Screens redesigned around how staff work', 'Separation of the screens from the business rules', 'Screens replaced in stages'],
  },
  {
    category: 'modernization', slug: 'memory-performance-tuning', title: 'Memory and speed problems',
    summary: 'Finding why a .NET program is slow, freezes or uses too much memory.',
    includes: ['Measurement before and after', 'Memory leaks', 'Screens that freeze'],
  },
  {
    category: 'modernization', slug: 'monolith-to-microservices', title: 'Dividing large systems',
    summary: 'Separating a large program into smaller parts that can be changed and released on their own.',
    includes: ['A plan of which parts to separate, and whether to', 'Parts moved one at a time', 'Reliable communication between parts'],
  },
  {
    category: 'specialized', slug: 'windows-desktop-utilities', title: 'Windows utilities and add-ins',
    summary: 'Small Windows programs that carry out regular tasks.',
    includes: ['Background services', 'Microsoft Outlook add-ins', 'Windows Explorer menu extensions'],
  },
  {
    category: 'specialized', slug: 'application-packaging', title: 'Installers and updates',
    summary: 'Installers for Windows software, with automatic updates and digital signing.',
    includes: ['MSI and EXE installers', 'Checks for required components', 'Automatic updates'],
  },
  {
    category: 'specialized', slug: 'cpp-to-csharp-porting', title: 'C++ to C#',
    summary: 'Connecting or moving older C++ code to C#.',
    includes: ['Review of code you own or have the right to change', 'C# wrappers around existing libraries', 'Rewriting in C#'],
  },
  {
    category: 'specialized', slug: 'data-synchronization-agents', title: 'Data synchronisation',
    summary: 'Background programs that move files or records between systems.',
    includes: ['Large file transfers', 'Bulk database updates', 'Copies to cloud storage'],
  },
];

export function servicePath(service: Pick<Service, 'category' | 'slug'>) {
  return `/en/services/${service.category}/${service.slug}`;
}

export function getService(category: string | undefined, slug: string | undefined) {
  return services.find((service) => service.category === category && service.slug === slug);
}

export function getServicesForCategory(category: ServiceCategoryId) {
  return services.filter((service) => service.category === category);
}

export function getCategory(category: ServiceCategoryId) {
  return serviceCategories.find((item) => item.id === category)!;
}
