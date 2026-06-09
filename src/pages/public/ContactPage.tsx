import React from 'react';
import { Phone, MessageCircle, Mail, Clock, MapPin } from 'lucide-react';
import { mockBranches } from '../../data/mockData';

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-display font-bold mb-2">Contact Us</h1>
      <p className="text-primary-500 mb-8">We're here to help. Reach us through any of the channels below.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="card p-6 mb-5">
            <h3 className="font-bold mb-4">Get In Touch</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3"><MapPin className="w-4 h-4 text-secondary-500 mt-0.5 shrink-0" /><div><div className="font-medium">Head Office</div><div className="text-primary-500">Unit 4B, Cityland Tower, EDSA<br/>Brgy. Wack-Wack, Mandaluyong City 1550</div></div></div>
              <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-secondary-500" /><a href="tel:028800-1234" className="text-secondary-600 hover:underline">(02) 8800-1234</a></div>
              <div className="flex items-center gap-3"><MessageCircle className="w-4 h-4 text-secondary-500" /><a href="tel:09171234567" className="text-secondary-600 hover:underline">0917-123-4567 (Viber / WhatsApp)</a></div>
              <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-secondary-500" /><a href="mailto:info@loanflowph.com" className="text-secondary-600 hover:underline">info@loanflowph.com</a></div>
              <div className="flex items-start gap-3"><Clock className="w-4 h-4 text-secondary-500 mt-0.5" /><div><div className="text-primary-600 dark:text-primary-400">Mon–Fri: 8:00 AM – 6:00 PM</div><div className="text-primary-500">Saturday: 9:00 AM – 3:00 PM</div></div></div>
            </div>
          </div>
          <div className="card p-5">
            <h3 className="font-bold mb-3 text-sm">All Branches</h3>
            {mockBranches.map(b => (
              <div key={b.id} className="py-2 border-b border-primary-100 dark:border-primary-700 last:border-0 text-sm">
                <div className="font-medium">{b.name}</div>
                <div className="text-primary-400 text-xs">{b.address.municipality} · {b.phone}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-bold mb-4">Send a Message</h3>
          <div className="space-y-4">
            <div><label className="form-label">Full Name</label><input className="form-input" placeholder="Juan dela Cruz" /></div>
            <div><label className="form-label">Mobile Number</label><input className="form-input" placeholder="0917-XXX-XXXX" /></div>
            <div><label className="form-label">Email Address</label><input className="form-input" type="email" placeholder="juan@email.com" /></div>
            <div><label className="form-label">Subject</label>
              <select className="form-select">
                <option>Loan Inquiry</option><option>Application Status</option><option>Payment Issue</option><option>Account Concern</option><option>Others</option>
              </select>
            </div>
            <div><label className="form-label">Message</label><textarea className="form-input resize-none" rows={4} placeholder="How can we help you?" /></div>
            <button className="btn btn-primary btn-md w-full" onClick={() => alert('Message sent! We will contact you within 24 hours.')}>Send Message</button>
          </div>
        </div>
      </div>
    </div>
  );
}
