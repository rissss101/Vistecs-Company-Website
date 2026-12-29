// Company details, taken from VISTECS-PROFILE.pdf. Edit them here.

export const company = {
  name: 'Vistecs Sdn Bhd',
  registrationNo: '202001013540(1369860-T)',
  incorporated: '9 June 2020',
  established: '2020',
  paidUpCapital: 'RM2 million',
  copyrightYears: '2027–2029', // shown in the footer
}

// Used by the footer, the About page and the Contact page
export const contact = {
  address:
    'E-3-02 East Wing, Metropolitan Square, Jalan PJU 8/1, Bandar Damansara Perdana, Petaling Jaya, Selangor',
  phone: '03 2391 9177',
  phoneHref: '+60323919177', // the same number in international form, for tel: links
  fax: '03 2391 9677',
  email: 'info@vistecs.com',
  website: 'www.vistecs.com',
}

// Headquarters and branches (About page, Contact page, footer).
// Add a branch address as  address: '...'  and it appears on the site.
export const offices = [
  { type: 'Headquarters', state: 'Selangor', address: contact.address },
  { type: 'Branch', state: 'Perak' },
  { type: 'Branch', state: 'Pahang' },
]

// Home page: "Who we support". Each sector has a photo in /public/images/.
//   area:     its place in the photo mosaic (see HomeView.vue): the GLC and private-sector
//             towers are the tall tiles at the sides, the other two are the wide tiles between
//   position: optional, which part of the photo stays in view when cropped
export const sectors = [
  { name: 'SMEs', image: '/images/sme.jpg', area: 'sme', position: 'center 40%' },
  { name: 'Government', image: '/images/government.jpg', area: 'gov', position: 'center 55%' },
  { name: 'GLCs', image: '/images/glc.jpg', area: 'glc', position: 'center 30%' },
  { name: 'Private sector', image: '/images/private.jpg', area: 'private' },
]

// About page: "About Vistecs"
export const about = [
  'Since our establishment in 2020, we have built up experience across a range of IT services and projects, with our team managing and implementing information technology projects.',
  'We continue to deliver excellent outcomes for each client’s needs and requirements. The company is growing strongly, as our milestones and portfolio to date show.',
]

// About page: "How we support you", from the profile's "Corporate Information".
// The short titles were added for the website; the text is the profile's.
// icon: a name from components/AppIcon.vue
export const approach = [
  {
    icon: 'globe',
    title: 'Support for every industry',
    text: 'Vistecs focuses on providing professional information and technology support services to all industries. Our customer support is extensive, including technical support for SMEs, Government, GLC and private sector organisations.',
  },
  {
    icon: 'chat',
    title: 'People-oriented care',
    text: 'Over the years we have continuously communicated with customers and listened to their opinions. We understand that support services are no longer limited to professional technology: they also need people-oriented design thinking to provide comprehensive care to customers.',
  },
  {
    icon: 'layers',
    title: 'One-stop, expert solutions',
    text: 'We focus on high-quality IT support and one-stop solutions. Our experts in different fields take care of each of your needs, with cost-effective solutions that fit your situation so you can solve technical matters with ease.',
  },
  {
    icon: 'wallet',
    title: 'Budget plans you can compare',
    text: 'We understand that customers need to plan for the future as the market changes, so we can develop a number of different IT support budget plans for you to compare and choose the most suitable one.',
  },
]

// Values: the About page cards and the Home page "Why Vistecs".
//   icon:     a name from components/AppIcon.vue (an emoji also works)
//   image:    the About page card photo, in /public/images/
//   position: optional, which part of the photo stays in view when cropped
//   accent:   a colour taken from the photo; tints the icon drawn over it
export const values = [
  {
    icon: 'chat',
    title: 'People-oriented',
    image: '/images/value-people.jpg',
    position: '50% center',
    accent: '#c9a35a',
    text: 'We listen to our customers and apply people-oriented design thinking to improve our service.',
  },
  {
    icon: 'support',
    title: 'One-stop solutions',
    image: '/images/value-one-stop.jpg',
    position: 'right center',
    accent: '#c98d54',
    text: 'High-quality IT support, with experts in different fields to take care of each of your needs.',
  },
  {
    icon: 'wallet',
    title: 'Cost-effective',
    image: '/images/value-cost.jpg',
    position: '78% center',
    accent: '#a8957a',
    text: 'Solutions that fit your situation, with different IT support budget plans to compare.',
  },
]

// About page: "Company documents". Each card opens its PDF from /public/Document/ in a new tab.
//   file:    the PDF's file name; the card's title is the same name without ".pdf"
//   caption: a line under the title
//   image:   the card photo: save it in /public/images/documents/ with the same name as the
//            PDF (e.g. CIDB-All.jpg). A placeholder shows until the photo is there.
//   position: which part of the photo stays in view when cropped
//   icon:    a name from components/AppIcon.vue
// To add a document: put the PDF in /public/Document/ and add a line here.
export const documents = [
  {
    file: 'CIDB-All.pdf',
    caption:
      'Registration with the Construction Industry Development Board Malaysia (CIDB), grade G3.',
    image: '/images/documents/CIDB-All.jpg',
    position: '75% center',
    icon: 'award',
  },
  {
    file: 'MOF-Bumiputera-Vistecs.pdf',
    caption: 'Bumiputera company status certificate from the Ministry of Finance Malaysia (MOF).',
    image: '/images/documents/MOF-Bumiputera-Vistecs.jpg',
    position: '50% center',
    icon: 'award',
  },
  {
    file: 'MOF-VISTECS.pdf',
    caption: 'Company registration with the Ministry of Finance Malaysia (MOF) as a supplier.',
    image: '/images/documents/MOF-VISTECS.jpg',
    position: '20% center',
    icon: 'award',
  },
  {
    file: 'SSM-VISTECS.pdf',
    caption: 'Company information from the Companies Commission of Malaysia (SSM).',
    image: '/images/documents/SSM-VISTECS.jpg',
    position: '20% center',
    icon: 'award',
  },
  {
    file: 'VISTECS-PROFILE.pdf',
    caption: 'Our company profile: who we are, the services and solutions we offer.',
    image: '/images/documents/VISTECS-PROFILE.jpg',
    position: '50% center',
    icon: 'document',
  },
]

// The profile mentions milestones but doesn't list them, and names no staff.
// Add entries and the matching section appears on the About page:
//   milestones: { year: '2021', text: '...' }
//   team:       { id: 1, name: '...', role: '...', bio: '...' }
export const milestones = []
export const team = []
