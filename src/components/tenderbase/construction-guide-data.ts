/** Sector guide shown behind "Learn more" on the Construction page: always in the page HTML, collapsed by default. */
export const constructionGuide = [
  { title: 'Who buys construction work', copy: 'Local authorities are the most frequent buyers, covering schools, housing, highways and civic buildings. NHS trusts, housing associations, universities, central government departments and bodies such as National Highways and the Ministry of Defence also procure building, civil engineering and maintenance works.' },
  { title: 'Routes to market', copy: 'Work is bought through open tenders, framework agreements and dynamic purchasing systems, known as dynamic markets under the Procurement Act 2023. Framework providers such as Crown Commercial Service, SCAPE, Pagabo, Procure Partnerships and Fusion21 let buyers call off work from pre-approved contractors, so winning a place early matters.' },
  { title: 'What buyers ask for', copy: 'Expect a selection stage covering finances, insurance, health and safety and past projects. Many buyers accept the Common Assessment Standard or an SSIP accreditation such as CHAS or Constructionline. Quality, price and social value are then scored at tender stage.' },
  { title: 'Where notices are published', copy: 'Higher-value UK notices appear on Find a Tender, with lower-value opportunities on Contracts Finder and the devolved portals: Public Contracts Scotland, Sell2Wales and eTendersNI. Irish opportunities are published on eTenders. Pipeline and market engagement notices signal work months before the tender itself.' },
];
export const constructionCpv = [
  ['45000000', 'Construction work'],
  ['45100000', 'Site preparation work'],
  ['45200000', 'Building and civil engineering works'],
  ['45300000', 'Building installation work'],
  ['45400000', 'Building completion work'],
  ['50700000', 'Repair and maintenance of building installations'],
  ['71000000', 'Architectural, engineering and inspection services'],
] as const;
