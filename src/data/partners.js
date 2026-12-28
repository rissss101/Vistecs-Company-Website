// Home page: "Our product partners", a strip of logos that scrolls sideways.
// Each logo is a file in /public/images/partners/ and links to the brand's own website.
//   name: shown to screen readers and as the tooltip
//   logo: the file name in /public/images/partners/
//   url:  the brand's official website (opens in a new tab)
// To add a partner: save its logo in /public/images/partners/ and add a line here.
const logoPath = (file) => `/images/partners/${file}`

export const partners = [
  { name: 'HP', logo: 'hp.svg', url: 'https://www.hp.com' },
  { name: 'Fortinet', logo: 'fortinet.svg', url: 'https://www.fortinet.com' },
  { name: 'Forcepoint', logo: 'forcepoint.svg', url: 'https://www.forcepoint.com' },
  { name: 'F5', logo: 'f5.svg', url: 'https://www.f5.com' },
  { name: 'Dell', logo: 'dell.svg', url: 'https://www.dell.com' },
  { name: 'Cisco', logo: 'cisco.svg', url: 'https://www.cisco.com' },
  { name: 'Barracuda', logo: 'barracuda.svg', url: 'https://www.barracuda.com' },
  { name: 'AWS', logo: 'aws.svg', url: 'https://aws.amazon.com' },
  { name: 'Autodesk', logo: 'autodesk.svg', url: 'https://www.autodesk.com' },
  { name: 'Allied Telesis', logo: 'alliedtelesis.svg', url: 'https://www.alliedtelesis.com' },
  { name: 'Aruba', logo: 'aruba.svg', url: 'https://www.arubanetworks.com' },
  { name: 'Arcserve', logo: 'arcserve.svg', url: 'https://www.arcserve.com' },
  { name: 'APC', logo: 'apc.svg', url: 'https://www.apc.com' },
  { name: 'Adobe', logo: 'adobe.svg', url: 'https://www.adobe.com' },
  { name: 'Acunetix', logo: 'acunetix.png', url: 'https://www.acunetix.com' },
  { name: 'Yeastar', logo: 'yeastar.svg', url: 'https://www.yeastar.com' },
  { name: 'Yealink', logo: 'yealink.png', url: 'https://www.yealink.com' },
  { name: 'WatchGuard', logo: 'watchguard.svg', url: 'https://www.watchguard.com' },
  { name: 'Kaspersky', logo: 'kaspersky.svg', url: 'https://www.kaspersky.com' },
  { name: 'Lenovo', logo: 'lenovo.svg', url: 'https://www.lenovo.com' },
  { name: 'ManageEngine', logo: 'manageengine.svg', url: 'https://www.manageengine.com' },
  { name: 'Microsoft', logo: 'microsoft.svg', url: 'https://www.microsoft.com' },
  { name: 'Nutanix', logo: 'nutanix.svg', url: 'https://www.nutanix.com' },
  { name: 'Palo Alto Networks', logo: 'paloalto.svg', url: 'https://www.paloaltonetworks.com' },
  { name: 'Peplink', logo: 'peplink.png', url: 'https://www.peplink.com' },
  { name: 'Sangfor', logo: 'sangfor.png', url: 'https://www.sangfor.com' },
  { name: 'Sophos', logo: 'sophos.svg', url: 'https://www.sophos.com' },
  {
    name: 'Symantec by Broadcom',
    logo: 'symantec.svg',
    url: 'https://www.broadcom.com/products/cybersecurity',
  },
  { name: 'Huawei', logo: 'huawei.svg', url: 'https://www.huawei.com' },
  { name: 'Hewlett Packard Enterprise', logo: 'hpe.svg', url: 'https://www.hpe.com' },
].map((partner) => ({ ...partner, logo: logoPath(partner.logo) }))
