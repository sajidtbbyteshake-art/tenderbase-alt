import { useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ChevronRight, MessageSquareWarning, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import { feedbackEmail, isBelowAverage, ratings, serviceGroups } from './feedback-data';
import './company-pages.css';
import './feedback-page.css';

export function FeedbackPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [issues, setIssues] = useState<Record<string, string[]>>({});
  const [opened, setOpened] = useState(false);
  const toggle = (key: string, issue: string) => setIssues(prev => {
    const list = prev[key] ?? [];
    return { ...prev, [key]: list.includes(issue) ? list.filter(i => i !== issue) : [...list, issue] };
  });
  const anyLow = ratings.some(r => isBelowAverage(answers[r.key] ?? '', r));
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = new FormData(event.currentTarget);
    const read = (k: string) => String(f.get(k) ?? '').trim();
    const details = Object.fromEntries(ratings.map(r => [r.key, read(`detail-${r.key}`)]));
    window.location.href = feedbackEmail({ name: read('name'), email: read('email'), company: read('company'), occupation: read('occupation'), service: read('service'), feedback: read('feedback'), answers, issues, details });
    setOpened(true);
  }
  return <><Header /><main className="co-page">
    <section className="co-hero"><div className="co-wrap"><nav className="co-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} /><span>Feedback</span></nav><span className="co-eyebrow">TENDERBASE · FEEDBACK</span><h1>Share your feedback</h1><p>Tell us what worked and what didn't. If something fell short, a few quick details help us fix it.</p></div></section>
    <section className="co-section"><div className="co-wrap fb-wrap"><form className="co-form" onSubmit={submit}>
      <h2>1. About you</h2><div className="co-form-grid">
        <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Contact email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
        <label>Company name<input name="company" autoComplete="organization" maxLength={150} /></label>
        <label>Occupation<input name="occupation" maxLength={100} /></label>
        <label className="co-wide">Please select the service you liked most<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{serviceGroups.map(g => <optgroup key={g.label} label={g.label}>{g.items.map(i => <option key={i}>{i}</option>)}</optgroup>)}</select></label>
      </div>
      <h2 className="fb-step">2. Your ratings</h2>
      {ratings.map(r => {
        const low = isBelowAverage(answers[r.key] ?? '', r);
        return <fieldset key={r.key} className="fb-q"><legend>{r.question}</legend>
          <div className="fb-scale">{r.options.map((o, i) => <label key={o} className="fb-opt" data-low={i < 2}><input type="radio" name={r.key} value={o} required checked={answers[r.key] === o} onChange={() => setAnswers(p => ({ ...p, [r.key]: o }))} />{o}</label>)}</div>
          {low && <div className="fb-follow" role="group" aria-label={`What went wrong: ${r.question}`}><p className="fb-follow-title"><MessageSquareWarning size={15} />What went wrong? Pick any that apply.</p>
            <div className="fb-chips">{r.issues.map(i => <button type="button" key={i} className="fb-chip" aria-pressed={(issues[r.key] ?? []).includes(i)} onClick={() => toggle(r.key, i)}>{i}</button>)}</div>
            <label>Anything specific? (optional)<input name={`detail-${r.key}`} maxLength={300} placeholder="e.g. which search, tender or delivery date" /></label></div>}
        </fieldset>;
      })}
      <h2 className="fb-step">3. {anyLow ? 'What one change would improve things most?' : 'Anything else to share?'}</h2>
      <label className="co-wide"><span className="fb-sr">Your feedback or suggestion</span><textarea name="feedback" required maxLength={4000} placeholder={anyLow ? 'Tell us the one fix that would make the biggest difference.' : 'What did you like most, or what could we add?'} /></label>
      <p className="co-form-note">By sending this feedback you consent to us using it for testimonials on our website or marketing materials. Opens an email draft to send from your email app.</p>
      <Button type="submit"><Send size={16} />Submit feedback<ArrowRight size={16} /></Button>
      {opened && <p role="status" className="co-form-status">Your email draft is ready. Your feedback has not been sent until you send that email.</p>}
    </form></div></section>
  </main><SiteFooter /></>;
}
