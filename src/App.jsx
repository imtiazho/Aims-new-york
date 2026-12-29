import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout.jsx';
import { Home } from './pages/Home.jsx';
import { About } from './pages/About.jsx';
import { Services } from './pages/Services.jsx';
import { WhyAIMS } from './pages/WhyAIMS.jsx';
import { Contact } from './pages/Contact.jsx';
import { NotFound } from './pages/NotFound.jsx';
const seo={'/':['AIMS & Associates | Financial & Corporate Advisory','Professional financial reporting, taxation, valuation and corporate advisory services in Bangladesh.'],'/about':['About AIMS & Associates | Professional Consultancy in Bangladesh','Learn about AIMS & Associates, our vision, mission and strategic objectives.'],'/services':['Financial & Corporate Advisory Services | AIMS & Associates','Explore accounting, taxation, corporate advisory, valuation and transaction support services.'],'/why-aims':['Why AIMS & Associates | Our Approach','Our approach to integrity, professional excellence and practical financial advisory.'],'/contact':['Contact AIMS & Associates | Dhaka, Bangladesh','Contact AIMS & Associates to discuss your financial and corporate advisory requirements.']};
function ScrollReset(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0);const [title,description]=seo[pathname]||['Page not found | AIMS & Associates','The requested page could not be found.'];document.title=title;document.querySelector('meta[name="description"]')?.setAttribute('content',description);document.querySelector('meta[property="og:title"]')?.setAttribute('content',title);document.querySelector('meta[property="og:description"]')?.setAttribute('content',description)},[pathname]);return null}
export default function App(){return <><ScrollReset/><Routes><Route element={<Layout/>}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/why-aims" element={<WhyAIMS/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></>}
