import { useState } from 'react';
import { Facebook, Linkedin, Mail, MapPin, MailCheck, Phone } from 'lucide-react';
import logo from '@/assets/tenderbase-correct-logo.png.asset.json';
import essex from '@/assets/essex-chamber.png.asset.json';

const B = 'https://tenderbase.co.uk';
const cols: [string, [string, string][]][] = [
  ['Quick Links', [['Home', '/'], ['Services', `${B}/services`], ['Book a service', `${B}/book-a-service`], ['Blogs', `${B}/blogs`], ['FAQ', '/faq']]],
  ['Company', [['About Us', '/about'], ['Contact', '/contact'], ['Careers', `${B}/careers`], ['Feedback', `${B}/feedback`]]],
  ['Tender Search', [['Search Tenders', `${B}/search-tenders`], ['Search Buyers', `${B}/search-buyers`], ['Search Suppliers', `${B}/search-suppliers`], ['Browse by Service', `${B}/search-by-service`], ['Browse by Location', '/locations'], ['Personalised Search', `${B}/personalised-search`]]],
  ['Important Information', [['Terms & Conditions', `${B}/terms-and-condition`], ['Rest API', `${B}/rest-api`], ['Integration', `${B}/integration`], ['Privacy', `${B}/privacy-policy`], ['Sitemap', `${B}/sitemap.xml`]]],
];
const contacts = [
  { id: 'mail', label: 'Mail Us', icon: Mail, text: 'contact@tenderbase.co.uk', href: 'mailto:contact@tenderbase.co.uk' },
  { id: 'call', label: 'Call Us', icon: Phone, text: '0330 133 1451', href: 'tel:03301331451' },
  { id: 'find', label: 'Find Us', icon: MapPin, text: 'Essex, United Kingdom', href: '/contact' },
];
const XIcon = () => <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8.1-9.3L1 2h7l4.8 6.3L18.9 2Zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20Z" /></svg>;

export function SiteFooter() {
  const [tab, setTab] = useState('mail');
  const active = contacts.find(c => c.id === tab);
  if (!active) return null;
  return <footer className="sf">
    <div className="sf-grid">
      {cols.map(([h, links], i) => <nav key={h} aria-label={h}>
        <h2>{h}</h2>
        <ul>{links.map(([l, href]) => <li key={l}><a href={href}>{l}</a></li>)}</ul>
        {i === 0 && <img className="sf-essex" src={essex.url} alt="Essex Chambers of Commerce – Proud Member" width={90} height={56} />}
      </nav>)}
      <div className="sf-side">
        <h2>Get to know more about our latest features.</h2>
        <form className="sf-sub" onSubmit={e => e.preventDefault()}>
          <MailCheck size={18} aria-hidden="true" />
          <input type="email" required placeholder="Please enter your email" aria-label="Email address" />
          <button type="submit">Subscribe</button>
        </form>
        <div className="sf-social"><span>Social Links :</span><div>
          <a href="https://www.facebook.com/tenderbase" aria-label="Facebook"><Facebook size={16} /></a>
          <a href="https://x.com/tenderbase" aria-label="X"><XIcon /></a>
          <a href="https://www.linkedin.com/company/tenderbase" aria-label="LinkedIn"><Linkedin size={16} /></a>
        </div></div>
        <div className="sf-tabs" role="tablist">{contacts.map(c => <button key={c.id} type="button" role="tab" aria-selected={tab === c.id} onClick={() => setTab(c.id)}><c.icon size={16} />{c.label}</button>)}</div>
        <a className="sf-contact" href={active.href}>{active.text}</a>
      </div>
    </div>
    <a href="/" className="sf-logo"><img src={logo.url} alt="Tenderbase" width={240} height={40} /></a>
    <p className="sf-copy">Copyright © {new Date().getFullYear()} Tenderbase Ltd. All rights reserved.</p>
  </footer>;
}
