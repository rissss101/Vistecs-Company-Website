// Company details, taken from VISTECS-PROFILE.pdf. Edit them here.

export const company = {
  name: 'Vistecs Sdn Bhd',
  registrationNo: '1369860-T',
  incorporated: '9 June 2020',
  paidUpCapital: 'RM2 million',
}

// Used by the footer, the About page and the Contact page
export const contact = {
  address: 'A-5-10, Empire Tower, Jalan SS16/1, 47500 Subang Jaya, Selangor',
  phone: '03 2391 9177',
  phoneHref: '+60323919177', // the same number in international form, for tel: links
  fax: '03 2391 9677',
  email: 'info@vistecs.com',
  website: 'www.vistecs.com',
}

// Home page hero
export const stats = [
  { value: '2020', label: 'Established' },
  { value: 'RM2M', label: 'Paid-up capital' },
  { value: '4', label: 'Sectors served' },
]

export const sectors = ['SMEs', 'Government', 'GLCs', 'Private sector']

// About page: "About Vistecs"
export const about = [
  'Since our establishment in 2020, we have built up experience across a range of IT services and projects, with our team managing and implementing information technology projects.',
  'We continue to deliver excellent outcomes for each client’s needs and requirements. The company is growing strongly, as our milestones and portfolio to date show.',
]

// About page: the profile's "Corporate Information"
export const approach = [
  'Vistecs focuses on providing professional information and technology support services to all industries. Our customer support is extensive, including technical support for SMEs, Government, GLC and private sector organisations.',
  'Over the years we have continuously communicated with customers and listened to their opinions. We understand that support services are no longer limited to professional technology: they also need people-oriented design thinking to provide comprehensive care to customers.',
  'We focus on high-quality IT support and one-stop solutions. Our experts in different fields take care of each of your needs, with cost-effective solutions that fit your situation so you can solve technical matters with ease.',
  'We understand that customers need to plan for the future as the market changes, so we can develop a number of different IT support budget plans for you to compare and choose the most suitable one.',
]

// icon: a name from components/AppIcon.vue (an emoji also works)
export const values = [
  {
    icon: 'chat',
    title: 'People-oriented',
    text: 'We listen to our customers and apply people-oriented design thinking to improve our service.',
  },
  {
    icon: 'support',
    title: 'One-stop solutions',
    text: 'High-quality IT support, with experts in different fields to take care of each of your needs.',
  },
  {
    icon: 'wallet',
    title: 'Cost-effective',
    text: 'Solutions that fit your situation, with different IT support budget plans to compare.',
  },
]

// The profile mentions milestones but doesn't list them, and names no staff.
// Add entries and the matching section appears on the About page:
//   milestones: { year: '2021', text: '...' }
//   team:       { id: 1, name: '...', role: '...', bio: '...' }
export const milestones = []
export const team = []
