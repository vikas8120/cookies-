import { useMemo, useState } from 'react';
import { Clock3, MapPin, MessageCircle, Phone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useShop } from '../context/ShopContext';

const faqs = [
  ['Do you offer custom boxes?', 'Yes - the gift box builder is designed to support custom demo orders.'],
  ['Can I save my selections?', 'Yes, cart, favorites, gift boxes, and contact messages persist in localStorage.'],
  ['Is there backend integration?', 'No. This is a frontend-only storefront with local browser storage.'],
];

export default function Contact() {
  const { contacts, setContacts, pushToast } = useShop();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const contactCount = useMemo(() => contacts.length, [contacts]);

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email';
    if (!form.phone.trim()) nextErrors.phone = 'Phone is required';
    if (!form.message.trim()) nextErrors.message = 'Message is required';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const next = [...contacts, { ...form, createdAt: new Date().toISOString() }];
    setContacts(next);
    setForm({ name: '', email: '', phone: '', message: '' });
    setSuccess('Thanks - your message was saved locally.');
    pushToast('Message saved locally. We will keep it warm.', 'success');
    setTimeout(() => setSuccess(''), 2500);
  };

  return (
    <div className="page-fade">
      <section className="section-wrap">
        <SectionHeading
          eyebrow="Contact"
          title="Talk to the bakery"
          description="Send a demo inquiry, explore opening hours, and browse the quick FAQ below."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <form onSubmit={submit} className="rounded-[2.4rem] bg-white p-6 shadow-luxe" data-reveal="">
            <div className="grid gap-4 sm:grid-cols-2">
              {['name', 'email', 'phone'].map((field) => (
                <label key={field} className="grid gap-2 text-sm font-medium text-chocolate/70">
                  {field}
                  <input
                    value={form[field]}
                    onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}
                    className="rounded-2xl border border-chocolate/10 bg-cream px-4 py-3 text-sm outline-none focus:border-chocolate"
                  />
                  {errors[field] && <span className="text-xs text-gold">{errors[field]}</span>}
                </label>
              ))}
            </div>
            <label className="mt-4 grid gap-2 text-sm font-medium text-chocolate/70">
              message
              <textarea
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                rows={6}
                className="rounded-2xl border border-chocolate/10 bg-cream px-4 py-3 text-sm outline-none focus:border-chocolate"
              />
              {errors.message && <span className="text-xs text-gold">{errors.message}</span>}
            </label>
            <button className="mt-6 rounded-full bg-chocolate px-6 py-3 text-sm font-semibold text-white shadow-luxe transition-transform duration-300 ease-out hover:-translate-y-0.5">
              Send message
            </button>
            {success && <p className="mt-4 rounded-2xl bg-green-50 p-4 text-sm text-green-800">{success}</p>}
          </form>

          <div className="space-y-5">
            <div className="rounded-[2rem] bg-white p-6 shadow-luxe" data-reveal="">
              <p className="text-xs uppercase tracking-[0.35em] text-gold">Store details</p>
              <div className="mt-4 space-y-3 text-sm text-chocolate/70">
                <p className="inline-flex items-center gap-3"><MapPin size={16} /> Demos & online gifting studio</p>
                <p className="inline-flex items-center gap-3"><Clock3 size={16} /> 9:00 AM - 9:00 PM</p>
                <p className="inline-flex items-center gap-3"><Phone size={16} /> +91 12345 67890</p>
                <p className="inline-flex items-center gap-3"><MessageCircle size={16} /> {contactCount} messages stored locally</p>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-luxe" data-reveal="">
              <p className="text-xs uppercase tracking-[0.35em] text-gold">FAQ</p>
              <div className="mt-4 space-y-3">
                {faqs.map(([question, answer], index) => (
                  <button
                    key={question}
                    onClick={() => setOpenFaq(index)}
                    className="w-full rounded-2xl border border-chocolate/10 bg-cream p-4 text-left transition-transform duration-300 ease-out hover:-translate-y-0.5"
                  >
                    <p className="font-semibold text-chocolate">{question}</p>
                    {openFaq === index && <p className="mt-2 text-sm leading-7 text-chocolate/70">{answer}</p>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
