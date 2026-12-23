// Services and solutions, taken from VISTECS-PROFILE.pdf.
//
//   icon:     a name from components/AppIcon.vue (an emoji also works)
//   summary:  short line for the Home page
//   details:  longer text shown under "Read more" on the Services page

import { contact } from './company'

// ---------- The profile's "Support" section ----------
export const supportIntro =
  'Comprehensive computer technical support services: people-oriented service with a full range of technical support.'

export const services = [
  {
    id: 1,
    icon: 'support',
    title: 'IT Managed Services & Support',
    summary: 'Monitoring and maintenance that minimises downtime and improves your efficiency.',
    description:
      'Monitoring and maintenance that minimises downtime and improves the efficiency of our clients’ business.',
    features: [
      'Onsite and remote IT support for offices in the Klang Valley',
      'System monitoring and maintenance',
      'Systems auditing',
      'Disaster recovery solutions and business continuity',
      'Design and deployment of IT solutions for offices',
      'Hardware and software procurement',
      'Business data backup and storage solutions',
    ],
  },
  {
    id: 2,
    icon: 'network',
    title: 'Network Management',
    summary: 'Proactive and predictive monitoring that protects your business in real time.',
    description:
      'Protect your business in real time with our proactive and predictive monitoring solutions, which alert you to any abnormal or malicious activity.',
    features: [
      'Infrastructure management',
      'Network monitoring and maintenance',
      'Wi-Fi solutions',
      'Network scoping, design, installation, configuration and troubleshooting',
      'Switches, routers and load balancers',
      'Structured cabling and fibre optic solutions',
      'Server rack design and deployment',
    ],
  },
  {
    id: 3,
    icon: 'cloud',
    title: 'Cloud Solutions',
    summary: 'Secure access to your data, email and applications, with room to scale.',
    description:
      'Secure data and email access, secure application access, and enhanced business scalability and flexibility, all within a robust cloud strategy.',
    features: [
      'Cloud computing and hybrid infrastructure',
      'Data centre relocation',
      'Private and public cloud',
    ],
    details: [
      'Cloud computing is the delivery of computing services, including servers, storage, databases, networking, software, analytics and intelligence, over the internet (“the cloud”) to offer faster innovation, flexible resources and economies of scale.',
      'Cloud services help you lower your operating costs, run your infrastructure more efficiently and scale as your business needs change.',
    ],
  },
  {
    id: 4,
    icon: 'shield',
    title: 'Security Solutions',
    summary: 'Tailored IT security against cyber attacks and data breaches.',
    description:
      'Tailored IT security that safeguards your business, minimises cyber attacks and data breaches, exposes hidden risks in your networks, stops unknown threats, and identifies and isolates compromised systems.',
    features: [
      'Ransomware protection',
      'Endpoint management and solutions',
      'Intrusion prevention and data leak prevention',
      'Network security and advanced threat protection',
      'Email security',
      'Website security with defence in depth',
      'Training and enforcement',
      'Vulnerability assessment and penetration testing',
    ],
  },
]

// ---------- The profile's "IT Solutions" section ----------
export const solutionsIntro =
  'The latest in technology innovation and lessons learnt from extensive market research and project experience. Research, opinion, thought leadership and cutting-edge insight, compiled by our world-class consultants to help guide your decision making.'

export const categories = ['All', 'Network', 'Security', 'Cloud & Data']

export const solutions = [
  {
    id: 1,
    icon: 'cable',
    category: 'Network',
    title: 'Network Wiring Engineering',
    description:
      'A high-quality, stable network keeps SMEs running smoothly. Our one-stop cabling solution creates a stable, beautiful and neat network.',
    features: [
      'Computer network and cabling engineering',
      'Patch panel installation for cabinets',
      'Cross-floor and cross-unit cabling works',
      'Testing, resetting and maintenance of existing networks',
    ],
    details: [
      'With years of cabling engineering, our team designs and arranges network locations, organises and labels data cables, and plans the cable routes through ceilings, floors and pipe spaces. Experienced engineers handle the rest, using high-quality cables and accessories.',
      'Over the years we have provided wiring services for small and medium-sized enterprise offices, including offices spread across floors.',
    ],
  },
  {
    id: 2,
    icon: 'wifi',
    category: 'Network',
    title: 'Wireless Network',
    description:
      'As more enterprise systems move to the cloud, wireless networks play a vital role in keeping them running smoothly, securely, quickly and reliably.',
    features: [
      'Indoor and outdoor wireless devices for better Wi-Fi, with fast and secure access anywhere',
      'Point-to-point wireless links between locations, such as headquarters and branch offices',
      'Wireless security: advanced encryption, secure authentication and rogue access point detection',
    ],
  },
  {
    id: 3,
    icon: 'key',
    category: 'Network',
    title: 'Virtual Private Network (VPN)',
    description:
      'A secure, encrypted tunnel between a device and the internet that protects your corporate network from snooping and interception.',
    details: [
      'Business data can be securely accessed anytime and anywhere, so your team can work remotely without obstruction.',
      'The encrypted connection helps ensure that sensitive data is transmitted safely and prevents unauthorised people from eavesdropping on the traffic. VPN technology is widely used in corporate environments.',
    ],
  },
  {
    id: 4,
    icon: 'lock',
    category: 'Security',
    title: 'Cyber Security',
    description:
      'An insecure network can lead to data leaks, network failures and hacking. Cyber security maintains and monitors your network to prevent threats, and is indispensable for small and medium-sized enterprises today.',
    details: [
      'Cyber security is the application of technologies, processes and controls to protect systems, networks, programs, devices and data from cyber attacks. It aims to reduce the risk of cyber attacks and protect against the unauthorised exploitation of systems, networks and technologies.',
    ],
  },
  {
    id: 5,
    icon: 'firewall',
    category: 'Security',
    title: 'Firewall Protection',
    description:
      'A firewall monitors and controls incoming and outgoing network traffic according to predetermined security rules.',
    details: [
      'Firewalls protect against inside and outside cyber attackers by shielding your computer or network from malicious or unnecessary traffic. They can also prevent malicious software from reaching a computer or network via the internet.',
    ],
  },
  {
    id: 6,
    icon: 'bug',
    category: 'Security',
    title: 'Antivirus System Protection',
    description:
      'Antivirus and powerful automatic security software protect workstations and devices from viruses, malware and ransomware.',
    details: [
      'Antivirus software helps protect your computer against malware and cybercriminals. It looks at data, web pages, files, software and applications travelling over the network to your devices, searches for known threats and monitors the behaviour of all programs, flagging suspicious behaviour.',
    ],
  },
  {
    id: 7,
    icon: 'server',
    category: 'Cloud & Data',
    title: 'Server Virtualization',
    description:
      'Virtualization helps businesses create IT infrastructure that is easy to manage and inexpensive, with greater flexibility and no dependence on a single piece of hardware.',
    features: [
      'Lower IT infrastructure costs and energy consumption',
      'Central monitoring and management of multiple virtual hosts from one interface',
      'Support for over 100 different operating systems, so old system versions are no longer a worry',
    ],
  },
  {
    id: 8,
    icon: 'backup',
    category: 'Cloud & Data',
    title: 'Backup Data Solution',
    description:
      'Data is an important asset. After hardware damage, accidental deletion, virus infection, fire or flood, our backup and recovery solutions let you efficiently restore your corporate data.',
    details: [
      'Data backup is the practice of copying data from a primary to a secondary location, to protect it in case of a disaster, accident or malicious action.',
      'Data is the lifeblood of modern organisations, and losing it can cause massive damage and disrupt business operations. This is why backing up your data is critical for all businesses, large and small.',
    ],
  },
]

// ---------- How we work: built from how the profile describes working with clients ----------
// This one IS a sequence, so numbering the steps makes sense.
export const processSteps = [
  { title: 'Listen', text: 'We talk with you and listen to your needs and opinions.' },
  { title: 'Plan', text: 'You compare IT support budget plans and choose the most suitable one.' },
  { title: 'Deploy', text: 'Our experts design, install and configure your solution.' },
  { title: 'Maintain', text: 'Monitoring and maintenance that keeps downtime to a minimum.' },
]

// ---------- Common questions: answers come from the profile ----------
export const faqs = [
  {
    question: 'Who do you provide support to?',
    answer:
      'SMEs, Government, GLC and private sector organisations. We provide professional IT support services to all industries.',
  },
  {
    question: 'Where is your onsite support available?',
    answer:
      'We provide onsite and remote IT support for offices in the Klang Valley. Our headquarters is at Empire Tower in Subang Jaya, Selangor.',
  },
  {
    question: 'Can we choose a plan that fits our budget?',
    answer:
      'Yes. We can develop a number of different IT support budget plans for you to compare, so you can choose the most suitable one.',
  },
  {
    question: 'Can you connect our headquarters and branch offices?',
    answer:
      'Yes. We set up point-to-point wireless connections between locations, such as headquarters and branch offices, and VPNs for secure remote access.',
  },
  {
    question: 'Do you handle network cabling?',
    answer:
      'Yes. We design, install and label network cabling, including patch panels and cross-floor or cross-unit works, and we test and maintain existing networks.',
  },
  {
    question: 'How do I get in touch?',
    answer: `Email ${contact.email}, call ${contact.phone}, visit our office in Subang Jaya, or send a message through the contact page.`,
  },
]
