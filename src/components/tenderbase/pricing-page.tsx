import { useState } from 'react';
import { Check, ChevronDown, ChevronRight, Diamond, FileSearch, Globe, Headphones, Map, MapPin, PenLine, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import { additionalUserLabel, annualMonthlyPrice, annualSaving, pricingPlans, sharedFeatures, type PricingPlan } from './pricing-data';
import faqGroups from './pricing-faq.json';
import './pricing-page.css';

const money = (value: number) => value.toLocaleString('en-GB', { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 });
const planIcons = [MapPin, Map, Diamond, Globe];
const comparison: { label: string; value: (plan: PricingPlan) => string }[] = [
  { label: 'Geographical coverage', value: p => p.coverage },
  { label: 'Additional team members', value: p => additionalUserLabel(p.additionalUsers) },
  { label: 'Open, awarded & expired tenders', value: p => p.scope },
  { label: 'Competitor tracking & alerts', value: p => p.scope },
  { label: 'Buyer behaviour analysis', value: p => p.scope },
  { label: 'Integration support', value: p => p.integration },
  { label: 'Ticket or email response', value: p => p.response },
  { label: 'Complimentary onboarding', value: p => p.onboarding },
];

export function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [faqTab, setFaqTab] = useState(0);
  return <><Header /><main className="pr-page">
    <div className="pr-wrap">
      <nav className="pr-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><ChevronRight size={13} /><span>Pricing</span></nav>
      <section className="pr-intro">
        <h1>Best Pricing for UK &amp; Ireland Tendering</h1>
        <h2>Choose the right plan to find and manage public sector tenders across the UK &amp; Ireland</h2>
        <p>Complete tender search, management and intelligence in one platform.<br />Start with a <span>14-day free trial — no payment today.</span></p>
        <div className="pr-billing"><div className="pr-switch" role="group" aria-label="Billing period"><Button variant={yearly ? 'ghost' : 'primary'} aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</Button><Button variant={yearly ? 'primary' : 'ghost'} aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly</Button></div><span className="pr-save"><Star size={15} />Save 25% with yearly</span></div>
      </section>
      <section className="pr-plans" aria-label="Pricing plans">{pricingPlans.map((plan, index) => {
        const Icon = planIcons[index] ?? Globe;
        const features = [
          `Full access to open, awarded and expired tenders (${plan.scope})`,
          additionalUserLabel(plan.additionalUsers),
          `Unlimited competitor discovery, tracking & alerts (${plan.scope})`,
          `Microsoft Teams, HubSpot, Salesforce, WhatsApp & Monday integrations — ${plan.integration.toLowerCase()}`,
          `Unlimited buyer behaviour analysis (${plan.scope})`,
          `Ticket or email response in ${plan.response}`,
          ...(plan.onboarding === 'Not included' ? [] : [`Complimentary onboarding: ${plan.onboarding}`]),
        ];
        return <article key={plan.slug} className={`pr-plan ${plan.tone}`} aria-label={plan.name}>
          {plan.popular && <span className="pr-popular">Most Popular</span>}
          <div className="pr-icon"><Icon size={25} strokeWidth={1.8} /></div><h2>{plan.name}</h2><p className="pr-plan-description">For suppliers looking for tenders {plan.coverage === 'UK-wide' ? 'across the UK' : plan.coverage === 'UK & Ireland' ? 'across the UK & Ireland' : `in ${plan.coverage.toLowerCase()}`}.</p>
          <div className="pr-price"><strong>£{money(yearly ? annualMonthlyPrice(plan) : plan.monthly)}</strong><span>/month</span></div>
          <p className="pr-bill-note">{yearly ? <>Billed £{money(plan.annual)} yearly<span>Save £{annualSaving(plan)} a year</span></> : 'Billed monthly'}</p>
          <Button variant={plan.popular ? 'primary' : 'outline'} asChild><a href={`https://tenderbase.co.uk/staging/signup/${plan.slug}/${plan.id}`}>Start 14-day free trial</a></Button>
          <p className="pr-feature-heading">Your {plan.name} plan includes:</p>
          <ul className="pr-features">{features.map((feature, n) => <li key={feature} className={n === 1 ? 'pr-users' : ''}><Check size={14} /><span>{feature}{n === 1 && plan.additionalUsers > 0 && <><br /><span>Allocate tenders and assign tasks.</span></>}</span></li>)}</ul>
        </article>;
      })}</section>
      <section className="pr-comparison"><h2 className="pr-section-heading">Compare plans at a glance</h2><p className="pr-section-sub">Choose your coverage and team access. Core tender tools are included in every plan.</p><div className="pr-table-scroll" role="region" aria-label="Plan comparison" tabIndex={0}><table className="pr-table"><thead><tr><th scope="col">Plan features</th>{pricingPlans.map(p => <th scope="col" key={p.slug}>{p.name}</th>)}</tr></thead><tbody>{comparison.map(row => <tr key={row.label}><td>{row.label}</td>{pricingPlans.map(p => <td key={p.slug}>{row.value(p)}</td>)}</tr>)}<tr className="pr-table-group"><td colSpan={5}>Included in every plan</td></tr>{sharedFeatures.map(feature => <tr key={feature}><td>{feature}</td>{pricingPlans.map(p => <td key={p.slug}><Check size={18} aria-label="Included" /></td>)}</tr>)}</tbody></table></div></section>
    </div>
    <section className="pr-addons"><div className="pr-wrap"><h2 className="pr-section-heading">Add-on services</h2><p className="pr-section-sub">Extra support for your tendering workflow.</p><div className="pr-addon-grid"><article className="pr-addon"><FileSearch size={34} /><h3>Request tender documents</h3><p>We source the available ITT, RFP, RFQ, PQQ and SQ documents for your selected tenders.</p><strong>£10 <small>/bundle</small></strong><p className="pr-addon-note">1 bundle includes 5 document requests.</p></article><article className="pr-addon"><PenLine size={34} /><h3>Request bid support</h3><p>We arrange the available tender documents for bid writers so they can provide a quote.</p><strong>£10 <small>/month</small></strong><p className="pr-addon-note">1 bundle includes 5 requests. Bid writing is quoted separately.</p></article></div></div></section>
    <section className="pr-faq pr-wrap"><h2 className="pr-section-heading">Frequently asked questions</h2><p className="pr-section-sub">Answers about Tenderbase plans, tools and services.</p><div className="pr-faq-layout"><aside className="pr-help"><Headphones size={32} /><h3>Tenderbase support</h3><p>Need help choosing your plan? Talk to our team about your coverage and requirements.</p><Button variant="outline" asChild><a href="/contact">Contact us<ChevronRight size={15} /></a></Button></aside><div><div className="pr-faq-tabs" role="tablist" aria-label="FAQ topics">{['Tender Management','Market Insights','Bid Services'].map((label,i) => <Button key={label} role="tab" id={`pr-tab-${i}`} aria-controls="pr-faq-content" aria-selected={faqTab === i} variant={faqTab === i ? 'primary' : 'ghost'} onClick={() => setFaqTab(i)}>{label}</Button>)}</div><div id="pr-faq-content" role="tabpanel" aria-labelledby={`pr-tab-${faqTab}`} key={faqTab}>{faqGroups[faqTab]?.map((item,i) => <details className="pr-answer" key={item.question}><summary><span>{String(i+1).padStart(2,'0')}</span>{item.question}<ChevronDown size={17} /></summary><p>{item.question === 'Can my whole team use the Tender Management features?' ? 'Local (Regional) has no additional team members. Regional Plus includes 1 additional team member. UK Wide and UK + Ireland each allow up to 3 additional team members, so your team can allocate tenders and assign tasks together.' : item.answer}</p></details>)}</div></div></div></section>
  </main><SiteFooter /></>;
}