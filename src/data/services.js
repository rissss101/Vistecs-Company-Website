// Services and solutions, based on VISTECS-PROFILE.pdf.
//
//   icon:   a name from components/AppIcon.vue
//   image:  a photo in /public/images/ (a placeholder shows until the file is added)
//   imagePosition: optional, which part of the photo stays in view when cropped
//   accent: a colour taken from the photo; tints the glass boxes and icons drawn over it

import { contact } from './company'

// ---------- IT support services (the profile's "Support" section) ----------
export const supportIntro =
  'Comprehensive, people-oriented technical support. From now on, your IT concerns are Vistecs business.'

export const services = [
  {
    id: 1,
    icon: 'support',
    image: '/images/service-managed-support.jpg',
    accent: '#c8693a', // sunset over the rails
    imagePosition: 'center top', // keeps the sunset sky above the rails in frame
    title: 'IT Managed Services & Support',
    summary: 'Monitoring and maintenance that minimises downtime and improves your efficiency.',
    description:
      'End-to-end IT support for offices across the Klang Valley, delivered onsite or remotely. We monitor, maintain and audit your systems, plan for disaster recovery, and handle hardware and software procurement, so your team stays productive with minimal downtime.',
  },
  {
    id: 2,
    icon: 'network',
    image: '/images/service-network-management.jpg',
    accent: '#c98a3e', // amber light trails
    title: 'Network Management',
    summary: 'Proactive and predictive monitoring that protects your business in real time.',
    description:
      'Proactive, predictive monitoring that protects your business in real time and alerts you to abnormal or malicious activity. From scoping and design to installation and troubleshooting, we look after your switches, routers, Wi-Fi and structured cabling.',
  },
  {
    id: 3,
    icon: 'cloud',
    image: '/images/service-cloud.jpg',
    imagePosition: '32% center', // keeps the dandelions in frame on tall cards
    accent: '#e0a86a', // golden dandelion light
    title: 'Cloud Solutions',
    summary: 'Secure access to your data, email and applications, with room to scale.',
    description:
      'A robust cloud strategy that gives your team secure access to data, email and applications. We help you lower operating costs, run your infrastructure more efficiently and scale with confidence as your business grows.',
  },
  {
    id: 4,
    icon: 'shield',
    image: '/images/service-security.jpg',
    imagePosition: '74% center', // keeps the owl in frame on tall cards
    accent: '#b08a6e', // the owl's feathers
    title: 'Security Solutions',
    summary: 'Tailored IT security against cyber attacks and data breaches.',
    description:
      'Tailored protection that minimises cyber attacks and data breaches. We expose hidden risks in your network, stop unknown threats and isolate compromised systems, backed by vulnerability assessments, penetration testing and staff training.',
  },
]

// ---------- IT solutions (the profile's "IT Solutions" section), in 4 categories ----------
export const solutionsIntro =
  'The latest in technology innovation and lessons learnt from extensive market research and project experience, compiled by our consultants to help guide your decisions.'

export const solutionCategories = [
  {
    id: 'cybersecurity',
    icon: 'shield',
    image: '/images/solution-cybersecurity.jpg',
    accent: '#c08a4a', // sandstone of the fortress walls
    title: 'Cybersecurity',
    intro:
      'An insecure network can lead to data leaks, network failures and hacking. Our layered protection safeguards your systems, networks, devices and data, an essential package for SMEs today.',
    items: [
      {
        icon: 'shieldPulse',
        title: 'Cybersecurity',
        text: 'Continuous maintenance and monitoring of your network to reduce the risk of cyber attacks and prevent unauthorised exploitation of your systems.',
      },
      {
        icon: 'wallFlame',
        title: 'Firewall Protection',
        text: 'Controls incoming and outgoing traffic against predetermined security rules, shielding your network from malicious or unnecessary traffic.',
      },
      {
        icon: 'virus',
        title: 'Antivirus System Protection',
        text: 'Automatic protection for devices against viruses, malware and ransomware, flagging suspicious program behaviour as it happens.',
      },
    ],
  },
  {
    id: 'network-engineering',
    icon: 'network',
    image: '/images/solution-network-engineering.jpg',
    accent: '#77a544', // leaf green of the banyan
    title: 'Network Engineering',
    intro:
      'A high-quality, stable network keeps your business running smoothly. Our engineers design, install and maintain wired and wireless networks that are fast, secure and neatly organised.',
    items: [
      {
        icon: 'ethernet',
        title: 'Network Wiring Engineering',
        text: 'One-stop structured cabling: route planning through ceilings and floors, patch panel installation, cross-floor and cross-unit works, labelling, and testing of existing networks.',
      },
      {
        icon: 'wifi',
        title: 'Wireless Network',
        text: 'Indoor and outdoor Wi-Fi with fast, secure access anywhere, and point-to-point links between headquarters and branch offices, protected by encryption and rogue access point detection.',
      },
      {
        icon: 'tunnel',
        title: 'Virtual Private Network (VPN)',
        text: 'Encrypted connections that let your team reach business data securely from anywhere, protecting your corporate network from snooping and interception.',
      },
    ],
  },
  {
    id: 'it-infrastructure',
    icon: 'server',
    image: '/images/solution-it-infrastructure.jpg',
    accent: '#d86a22', // burnt orange of the beams
    title: 'IT Infrastructure',
    intro:
      'Reliable infrastructure that is easy to manage, cost-efficient and ready for the unexpected, so your operations keep running whatever happens.',
    items: [
      {
        icon: 'layers',
        title: 'Server Virtualization',
        text: 'Run multiple virtual servers on shared hardware and manage them from one interface, cutting infrastructure and energy costs, with support for over 100 operating systems.',
      },
      {
        icon: 'restore',
        title: 'Data Recovery',
        text: 'Your corporate data copied to a secondary location, so you can restore it efficiently after hardware damage, accidental deletion, virus infection, fire or flood.',
      },
    ],
  },
  {
    id: 'cloud-infrastructure',
    icon: 'cloud',
    image: '/images/solution-cloud-infrastructure.jpg',
    accent: '#a9b4bd', // silver of the fog
    title: 'Cloud Infrastructure',
    intro:
      'Cloud computing delivers servers, storage, databases, networking and software over the internet, giving you faster innovation, flexible resources and economies of scale.',
    items: [
      {
        icon: 'cloudServer',
        title: 'Cloud Computing & Hybrid Infrastructure',
        text: 'Combine on-premises systems with cloud services to run your infrastructure more efficiently and scale as your business needs change.',
      },
      {
        icon: 'cloudLock',
        title: 'Private & Public Cloud',
        text: 'Secure access to your data, email and applications in the cloud model that suits your business: private, public, or a mix of both.',
      },
      {
        icon: 'truck',
        title: 'Data Centre Relocation',
        text: 'Planned migration of your servers and systems to a new data centre or to the cloud, managed by our team from start to finish.',
      },
    ],
  },
]

// ---------- How we work: built from how the profile describes working with clients ----------
export const processSteps = [
  {
    icon: 'chat',
    title: 'Listen',
    text: 'We talk with you and listen to your needs and opinions.',
  },
  {
    icon: 'layers',
    title: 'Plan',
    text: 'You compare IT support budget plans and choose the most suitable one.',
  },
  {
    icon: 'server',
    title: 'Deploy',
    text: 'Our experts design, install and configure your solution.',
  },
  {
    icon: 'support',
    title: 'Maintain',
    text: 'Monitoring and maintenance that keeps downtime to a minimum.',
  },
]

// ---------- Common questions: answers come from the profile ----------
export const faqs = [
  {
    question: 'Who do you provide support to?',
    answer:
      'SMEs, Government, GLC and private sector organisations. We provide professional IT support services to all industries.',
  },
  {
    question: 'Where are you located?',
    answer:
      'Our headquarters is at Metropolitan Square in Petaling Jaya, Selangor, with branches in Perak and Pahang. We provide onsite and remote IT support for offices in the Klang Valley.',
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
    answer: `Email ${contact.email}, call ${contact.phone}, visit our office in Petaling Jaya, or send a message through the contact page.`,
  },
]
