import { Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from './ContactForm';
import Reveal from './Reveal';

const contactInfo = [
  { icon: Mail, title: 'Email', content: 'aquibahmed21@gmail.com', href: 'mailto:aquibahmed21@gmail.com' },
  { icon: Phone, title: 'Phone', content: '+91 (805) 069-1979', href: 'tel:+918050691979' },
  {
    icon: MapPin,
    title: 'Location',
    content: 'Bengaluru, Karnataka, India',
    href: 'https://www.google.com/maps/@13.0154536,77.6099238,13z?entry=ttu&g_ep=EgoyMDI1MDExNS4wIKXMDSoASAFQAw%3D%3D',
  },
];

const Contact = () => (
  <section id="contact" className="section">
    <div className="container-x">
      <Reveal className="card overflow-hidden">
        <div className="grid lg:grid-cols-5">
          <div
            className="p-6 sm:p-10 lg:col-span-2"
            style={{ backgroundImage: 'radial-gradient(420px 320px at 0% 0%, rgba(59,130,246,0.18), transparent 70%)' }}
          >
            <p className="eyebrow">Contact</p>
            <h2 className="h2">Let's talk.</h2>
            <p className="mt-3 leading-relaxed">Have a project, a question, or just want to say hi? I read every message.</p>
            <div className="mt-8 space-y-3">
              {contactInfo.map(({ icon: Icon, title, content, href }) => (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-xl p-2 -mx-2 transition-colors hover:bg-white/[0.05]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400"><Icon size={18} /></div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-slate-500">{title}</div>
                    <div className="truncate text-slate-200 group-hover:text-white">{content}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div className="border-t border-white/[0.08] p-6 sm:p-10 lg:col-span-3 lg:border-l lg:border-t-0">
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Contact;
