import { useRef, useState } from 'react';
import { useSearchParams, Link, useNavigate, useLocation } from 'react-router';
import { products, categories, images, companyInfo } from '@/data/catalogue';
import { trackConversion } from '@/lib/analytics';
import { getLangFromPathname, localizePath } from '@/lib/i18n';
import { Phone, MessageCircle, Mail, MapPin, CheckCircle2, ShieldCheck, FileText } from 'lucide-react';

export function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const lang = getLangFromPathname(location.pathname);
  const isFr = lang === 'fr';
  const [params] = useSearchParams();
  const initialProduct = params.get('product') || '';
  const selected = products.find((p) => p.name === initialProduct || p.slug === initialProduct);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    country: '',
    phone: '',
    product: selected ? selected.name : initialProduct || (products[0]?.name ?? ''),
    quantity: '500 Pieces',
    specifications: '',
    packaging: '',
    destinationPort: '',
    details: '',
    consent: true,
  });

  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const validateRequiredFields = (): boolean => {
    const missing: string[] = [];
    if (!formData.name.trim()) missing.push('Full Name');
    if (!formData.company.trim()) missing.push('Business / Company Name');
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      missing.push('a valid Work Email');
    }
    if (!formData.country.trim()) missing.push('Country / Region');
    if (!formData.consent) missing.push('Privacy Policy consent');

    if (missing.length > 0) {
      setFormError(
        isFr
          ? `Veuillez renseigner les champs obligatoires : ${missing.join(', ')}.`
          : `Please complete the required fields: ${missing.join(', ')}.`
      );
      formRef.current?.reportValidity();
      return false;
    }
    setFormError(null);
    return true;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateRequiredFields()) return;
    const text = `*New B2B Quotation Request - Arpit Impex*
----------------------------------------
*Name:* ${formData.name || 'Not provided'}
*Company:* ${formData.company || 'Not provided'}
*Email:* ${formData.email || 'Not provided'}
*Country:* ${formData.country || 'Not specified'}
*Phone/WhatsApp:* ${formData.phone || 'Not provided'}
*Product Model:* ${formData.product}
*Target Quantity:* ${formData.quantity}
*Finish / Specs:* ${formData.specifications || 'Standard specifications'}
*Packaging / OEM:* ${formData.packaging || 'Standard export packaging'}
*Destination Port/City:* ${formData.destinationPort || 'Not specified'}
*Additional Notes:* ${formData.details || 'Please provide quotation, MOQ terms, and availability.'}`;

    const url = `https://wa.me/918285687940?text=${encodeURIComponent(text)}`;
    trackConversion('enquiry_submit', { method: 'whatsapp', product: formData.product, country: formData.country || 'unknown' });
    window.open(url, '_blank');
    setSubmitted(true);
    const orderId = `AI-${Date.now()}`;
    const searchParams = new URLSearchParams({
      order_id: orderId,
      email: formData.email || '',
      country: formData.country || 'US',
    });
    navigate(`/thank-you?${searchParams.toString()}`);
  };

  const handleMailtoSubmit = () => {
    if (!validateRequiredFields()) {
      return;
    }
    const subject = encodeURIComponent(`B2B Quotation Request: ${formData.product} - ${formData.company || formData.name}`);
    const body = encodeURIComponent(`B2B QUOTATION REQUEST - ARPIT IMPEX
=========================================
Contact Name: ${formData.name}
Company Name: ${formData.company}
Work Email: ${formData.email}
Country: ${formData.country}
Phone / WhatsApp: ${formData.phone}

Product Required: ${formData.product}
Target Quantity: ${formData.quantity}
Required Material / Finish / Dimensions: ${formData.specifications}
Packaging or Private-Label Requirement: ${formData.packaging}
Destination Port or City: ${formData.destinationPort}

Enquiry Notes & Specifications:
${formData.details}`);

    trackConversion('enquiry_submit', { method: 'email', product: formData.product, country: formData.country || 'unknown' });
    window.location.href = `mailto:${companyInfo.email}?subject=${subject}&body=${body}`;
    const orderId = `AI-${Date.now()}`;
    const searchParams = new URLSearchParams({
      order_id: orderId,
      email: formData.email || '',
      country: formData.country || 'US',
    });
    setTimeout(() => {
      navigate(`/thank-you?${searchParams.toString()}`);
    }, 400);
  };

  return (
      <section className="section contact-section">
      <div>
        <p className="eyebrow">{isFr ? 'BUREAU SOURCING & EXPORT DIRECT' : 'DIRECT SOURCING & EXPORT DESK'}</p>
        <h1>{isFr ? 'Demander un devis B2B de quincaillerie' : 'Request a B2B Hardware Quotation'}</h1>
        <p>
          {isFr
            ? 'Indiquez les produits recherchés, la quantité approximative et votre pays de destination. Nous étudierons votre besoin et confirmerons les détails techniques, la disponibilité et le devis.'
            : 'Tell us which products you need, the approximate quantity and your destination country. We will review the requirement and confirm the product details, availability, quotation and next steps.'}
        </p>

        <div className="contact-info-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
            <img src="/images/logo.webp" alt="Arpit Impex" width="48" height="48" style={{ objectFit: 'contain' }} />
            <div>
              <h3 style={{ margin: 0 }}>{companyInfo.name}</h3>
              <small style={{ color: 'var(--bronze)', fontWeight: 700, fontSize: '12px', letterSpacing: '0.5px' }}>
                ALIGARH SOURCING & EXPORT DESK
              </small>
            </div>
          </div>
          <p className="contact-person">
            <strong>Contact Person:</strong> {companyInfo.contactPerson}
          </p>
          <div className="contact-detail-item">
            <MapPin size={18} className="contact-icon" style={{ flexShrink: 0, marginTop: '3px' }} />
            <div>
              <span>{companyInfo.location}</span>
              <div style={{ marginTop: '6px' }}>
                <a
                  href={companyInfo.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '12px',
                    color: 'var(--bronze)',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  View on Google Maps ↗
                </a>
              </div>
            </div>
          </div>
          <div className="contact-detail-item">
            <Phone size={18} className="contact-icon" />
            <a
              href={`tel:${companyInfo.phone}`}
              onClick={() => trackConversion('phone_click', { source: 'contact_card' })}
            >
              {companyInfo.phone}
            </a>
          </div>
          <div className="contact-detail-item">
            <Mail size={18} className="contact-icon" />
            <a
              href={`mailto:${companyInfo.email}`}
              onClick={() => trackConversion('email_click', { source: 'contact_card' })}
            >
              {companyInfo.email}
            </a>
          </div>
          <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: '12px', color: 'var(--text-muted)' }}>
            <span style={{ display: 'inline-block', marginRight: '14px' }}>
              <strong>GSTIN:</strong> {companyInfo.gstNumber}
            </span>
            <span>
              <strong>Hours:</strong> {companyInfo.openingHours}
            </span>
          </div>

          <div className="contact-quick-actions">
            <a
              href={`https://wa.me/918285687940?text=${encodeURIComponent('Hi Arpit Impex, I would like to enquire about your hardware products.')}`}
              className="quick-btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion('whatsapp_click', { source: 'contact_quick_actions' })}
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
            <a
              href={`tel:${companyInfo.phone}`}
              className="quick-btn-call"
              onClick={() => trackConversion('phone_click', { source: 'contact_quick_actions' })}
            >
              <Phone size={16} /> Call Sales Desk
            </a>
          </div>

          <div className="contact-qr-box">
            <div className="contact-qr-img-wrap">
              <a
                href="https://wa.me/918285687940"
                target="_blank"
                rel="noopener noreferrer"
                title="Open WhatsApp chat with Arpit Impex"
                aria-label="Scan or open WhatsApp QR Code"
              >
                <img
                  src="/images/whatsapp-qr.webp"
                  alt="WhatsApp QR Code for Quick Connect to Arpit Impex Sales Desk"
                  width="96"
                  height="96"
                  className="contact-qr-img"
                  loading="lazy"
                />
              </a>
            </div>
            <div className="contact-qr-details">
              <span className="contact-qr-badge">QUICK CONNECT</span>
              <h4>Scan to Chat on WhatsApp</h4>
              <p>Scan with your phone camera for instant connection with our Aligarh export sales desk.</p>
              <a
                href="https://wa.me/918285687940"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-qr-action-link"
              >
                Open WhatsApp (+91 8285687940) →
              </a>
            </div>
          </div>
        </div>

        {selected ? (
          <div className="selected-product-preview">
            <div className="selected-product-img">
              <img
                src={selected.image}
                alt={`${selected.name} model ${selected.modelNumber}`}
                width="400"
                height="300"
              />
            </div>
            <h4>{selected.name} (SKU: {selected.modelNumber})</h4>
            <p className="selected-product-desc">{selected.description}</p>
            <div style={{ marginTop: '8px', fontSize: '12px', color: 'var(--bronze)', fontWeight: 600 }}>
              Available on enquiry
            </div>
          </div>
        ) : (
          <div className="selected-product-preview">
            <div className="selected-product-img">
              <img
                src={images.executiveOffice}
                alt="Arpit Impex Commercial Sourcing Desk and Executive Office"
                width="400"
                height="300"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <h4>Official Factory & Sourcing Desk</h4>
            <p className="selected-product-desc">
              Direct factory coordination from our facilities in Aligarh, Uttar Pradesh. Supplying wholesale distributors, retail hardware chains, and overseas export trade partners.
            </p>
          </div>
        )}
      </div>

      <div className="form-panel">
        <h2>Request a B2B Quotation</h2>
        <p className="form-subheading">
          For a faster quotation, include model numbers or drawings, required dimensions and finish, estimated quantity, packaging preferences and destination port or city.
        </p>

        {submitted ? (
          <div className="form-success-box">
            <CheckCircle2 size={36} color="#16a34a" />
            <h3>Enquiry Prepared</h3>
            <p style={{ maxWidth: '420px', margin: '0 auto' }}>
              Thank you for contacting Arpit Impex. Your enquiry details have been prepared for submission. We will review the information and respond using the contact details you provided.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="button outline"
                onClick={handleMailtoSubmit}
              >
                <Mail size={16} /> Send via Email Too
              </button>
              <button
                type="button"
                className="button"
                onClick={() => setSubmitted(false)}
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleWhatsAppSubmit} noValidate>
            {formError && (
              <div className="form-error-alert" role="alert" aria-live="polite">
                {formError}
              </div>
            )}
            <div className="form-grid">
              <label>
                <span>{isFr ? 'Nom complet' : 'Full Name'} <span aria-hidden="true">*</span></span>
                <input
                  required
                  aria-required="true"
                  autoComplete="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={isFr ? 'ex. Jean Dupont' : 'e.g. Ramesh Kumar / John Smith'}
                />
              </label>
              <label>
                <span>{isFr ? 'Nom de l’entreprise' : 'Business / Company Name'} <span aria-hidden="true">*</span></span>
                <input
                  required
                  aria-required="true"
                  autoComplete="organization"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder={isFr ? 'ex. Dupont Quincaillerie SAS' : 'e.g. Smith Hardware Ltd / Global Traders'}
                />
              </label>
              <label>
                <span>{isFr ? 'E-mail professionnel' : 'Work Email'} <span aria-hidden="true">*</span></span>
                <input
                  required
                  aria-required="true"
                  autoComplete="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                />
              </label>
              <label>
                <span>{isFr ? 'Pays / Région' : 'Country / Region'} <span aria-hidden="true">*</span></span>
                <input
                  required
                  aria-required="true"
                  autoComplete="country-name"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder={isFr ? 'ex. France, Belgique, Canada, Maroc' : 'e.g. United Arab Emirates, United Kingdom, USA, India'}
                />
              </label>
              <label>
                WhatsApp / Phone (with country code)
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+971 50 123 4567 / +91 98765 43210"
                />
              </label>
              <label>
                Target Order Quantity
                <input
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="e.g. 500 Pieces, 2000 Sets"
                />
              </label>

              <label className="full">
                Product Name or Model *
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                >
                  <optgroup label="Door Locks & Rim Locks">
                    {products
                      .filter((p) => p.category === 'door-locks')
                      .map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name} ({p.modelNumber}){p.sourceStatus === 'Available on enquiry' ? ' — Available on enquiry' : ''}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Mortise Lock Bodies & Latches">
                    {products
                      .filter((p) => p.category === 'lock-bodies')
                      .map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name} ({p.modelNumber}){p.sourceStatus === 'Available on enquiry' ? ' — Available on enquiry' : ''}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Cylinder Locks & Keys">
                    {products
                      .filter((p) => p.category === 'cylinder-locks')
                      .map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name} ({p.modelNumber}){p.sourceStatus === 'Available on enquiry' ? ' — Available on enquiry' : ''}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Door Handles & Fittings">
                    {products
                      .filter((p) => p.category === 'door-handles')
                      .map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name} ({p.modelNumber}){p.sourceStatus === 'Available on enquiry' ? ' — Available on enquiry' : ''}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Heavy-Duty Hinges & Gate Hardware">
                    {products
                      .filter((p) => p.category === 'hinges')
                      .map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name} ({p.modelNumber})
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Cast Iron Ironmongery, Padbolts & Gate Latches">
                    {products
                      .filter((p) => p.category === 'bolts-latches')
                      .map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name} ({p.modelNumber})
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Structural Brackets, Clamps & Ancillary Hardware">
                    {products
                      .filter((p) => p.category === 'brackets-anchors')
                      .map((p) => (
                        <option key={p.slug} value={p.name}>
                          {p.name} ({p.modelNumber})
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="General Category Enquiries">
                    {categories.map((c) => (
                      <option key={c.id} value={`${c.name} (General Enquiry)`}>
                        {c.name} (General Category Supply)
                      </option>
                    ))}
                  </optgroup>
                  <option value="Custom Hardware / OEM Stamping">Custom Hardware / OEM Tooling Drawing</option>
                </select>
              </label>

              <label>
                Required Finish / Material / Dimensions (optional)
                <input
                  name="specifications"
                  value={formData.specifications}
                  onChange={handleChange}
                  placeholder="e.g. Matte Black finish, 70mm cylinder, 60mm backset"
                />
              </label>

              <label>
                Packaging or Private-Label (optional)
                <input
                  name="packaging"
                  value={formData.packaging}
                  onChange={handleChange}
                  placeholder="e.g. Standard export carton, buyer branded box"
                />
              </label>

              <label className="full">
                Destination Port or Delivery City (optional)
                <input
                  name="destinationPort"
                  value={formData.destinationPort}
                  onChange={handleChange}
                  placeholder="e.g. Jebel Ali Port, Dubai / Felixstowe, UK / Nhava Sheva / Mumbai"
                />
              </label>

              <label className="full">
                Message / Specification Details
                <textarea
                  name="details"
                  rows={4}
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Please mention any specific dimension requirements, keying requirements (keyed alike / master keyed), target delivery date, or certification/compliance requirements..."
                />
              </label>

              <div className="full" style={{ marginTop: '4px' }}>
                <label style={{ flexDirection: 'row', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '12px', color: 'var(--quiet)' }}>
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    required
                    style={{ width: 'auto', margin: 0 }}
                  />
                  <span>
                    I agree to Arpit Impex contacting me regarding this commercial hardware inquiry in accordance with the <Link to="/privacy" style={{ color: 'var(--bronze)', textDecoration: 'underline' }}>Privacy Policy</Link>.
                  </span>
                </label>
              </div>
            </div>

            <div className="form-submit-actions">
              <button type="submit" className="button submit-whatsapp-btn">
                <MessageCircle size={18} /> {isFr ? 'Continuer sur WhatsApp' : 'Continue via WhatsApp'}
              </button>
              <button
                type="button"
                className="button outline"
                onClick={handleMailtoSubmit}
              >
                <Mail size={16} /> {isFr ? 'Préparer la demande par e-mail' : 'Prepare Email Enquiry'}
              </button>
            </div>
            <small className="form-disclaimer">
              {isFr
                ? 'Connexion directe avec notre équipe commerciale d’Aligarh. Commandes B2B en gros uniquement. Nous répondons avec devis, MOQ, délais et options de fret.'
                : 'Direct connection with Arpit Impex sales desk. Bulk commercial supply only. We review specifications and reply with quotation, confirmed MOQ, production timelines, and freight options.'}
            </small>
          </form>
        )}
      </div>
    </section>
  );
}
