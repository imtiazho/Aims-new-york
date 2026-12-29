import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Photo, photos } from '../components/UI.jsx';

const details=[
 ['Email','info@aimsasso.com','mailto:info@aimsasso.com',Mail],
 ['Phone · dummy placeholder','+1 (202) 555-0147',null,Phone],
 ['Location · placeholder','United States',null,MapPin],
];

export function Contact(){return <div className="fade-in">
 <section className="bg-[#f6f5f1] py-16 sm:py-20"><div className="wrap"><p className="eyebrow">Contact AIMS & Associates</p><h1 className="title mt-4 max-w-3xl">Let’s start a conversation</h1><p className="mt-5 max-w-2xl text-base leading-7 text-muted">Tell us about your business requirements. Our team would be glad to hear from you.</p></div></section>
 <section className="section"><div className="wrap grid gap-8 lg:grid-cols-[.88fr_1.12fr] lg:items-stretch">
  <div className="flex flex-col justify-between rounded-card bg-forest p-7 text-white sm:p-10"><div><p className="eyebrow !text-lime">Get in touch</p><h2 className="mt-4 font-heading text-3xl font-semibold">We’re here to listen.</h2><p className="mt-4 max-w-md text-sm leading-7 text-white/70">Reach out directly to discuss accounting, financial reporting, taxation, valuation or corporate advisory support.</p><div className="mt-8 space-y-5">{details.map(([label,value,href,Icon])=><div key={label} className="flex items-start gap-4">{href?<a href={href} aria-label={`${label}: ${value}`} className="contact-detail-icon"><Icon size={18}/></a>:<span className="contact-detail-icon"><Icon size={18}/></span>}<div><span className="block text-xs text-white/55">{label}</span>{href?<a className="mt-1 block text-sm font-semibold text-white hover:text-lime" href={href}>{value}</a>:<span className="mt-1 block text-sm font-semibold">{value}</span>}</div></div>)}</div></div><p className="mt-10 border-t border-white/15 pt-5 text-xs leading-6 text-white/50">The US phone number and location shown here are placeholders and should be replaced with approved company details.</p></div>
  <div className="relative min-h-[450px] overflow-hidden rounded-card"><Photo src={photos.contact} alt="Bright, welcoming business consultation space"/><div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent"/><div className="absolute inset-x-5 bottom-5 flex flex-col items-start justify-between gap-4 rounded-2xl bg-white/95 p-5 backdrop-blur sm:flex-row sm:items-center"><div><span className="eyebrow">AIMS & Associates</span><p className="mt-1 font-heading text-lg font-semibold">Professional financial & corporate advisory</p></div><a href="mailto:info@aimsasso.com" className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-lime text-forest" aria-label="Email AIMS & Associates"><ArrowUpRight size={19}/></a></div></div>
 </div></section>
 <section className="wrap flex flex-col items-start justify-between gap-5 border-t border-line py-12 sm:flex-row sm:items-center"><div><h2 className="font-heading text-2xl font-semibold">Explore how we can help.</h2><p className="mt-2 text-sm text-muted">See the financial and corporate advisory services offered by AIMS.</p></div><Link to="/services" className="btn btn-dark">Explore services <ArrowRight size={16}/></Link></section>
</div>}
