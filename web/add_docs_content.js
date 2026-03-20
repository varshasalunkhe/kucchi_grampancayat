const fs = require('fs');

const jsPath = 'c:/Namrata/kuchi_grampanchayat/web/pages/documents.js';
const cssPath = 'c:/Namrata/kuchi_grampanchayat/web/styles/Documents.module.css';

let jsContent = fs.readFileSync(jsPath, 'utf8');
let cssContent = fs.readFileSync(cssPath, 'utf8');

const jsFormsFaqs = `
const forms = [
  {
    title: 'Birth Certificate',
    desc: 'Request an official birth certificate for your child or family member.',
    fields: [
      { label: 'Your Name', placeholder: 'Full name' },
      { label: "Child's Name", placeholder: "Child's full name" },
      { label: 'Date of Birth', placeholder: 'DD/MM/YYYY' },
      { label: "Father's Name", placeholder: "Father's name" },
      { label: "Mother's Name", placeholder: "Mother's name" },
      { label: 'Email Address', placeholder: 'your.email@example.com' }
    ]
  },
  {
    title: 'Death Certificate',
    desc: 'Apply for a death certificate for official and legal purposes.',
    fields: [
      { label: 'Your Name', placeholder: 'Full name' },
      { label: "Deceased Person's Name", placeholder: 'Full name' },
      { label: 'Date of Death', placeholder: 'DD/MM/YYYY' },
      { label: 'Age at Death', placeholder: 'Age' },
      { label: 'Relationship to Deceased', placeholder: 'Relationship' },
      { label: 'Email Address', placeholder: 'your.email@example.com' }
    ]
  },
  {
    title: 'Marriage Certificate',
    desc: 'Apply for a marriage certificate for legal and official recognition.',
    fields: [
      { label: 'Your Name', placeholder: 'Full name' },
      { label: "Husband's Name", placeholder: 'Full name' },
      { label: "Wife's Name", placeholder: 'Full name' },
      { label: 'Date of Marriage', placeholder: 'DD/MM/YYYY' },
      { label: 'Registration Number', placeholder: 'Registration number' },
      { label: 'Email Address', placeholder: 'your.email@example.com' }
    ]
  }
];

const faqs = [
  {
    q: 'How long does it take to get a certificate?',
    a: 'Processing time varies by certificate type (typically 3-20 working days). You can check the status through our office or contact number.'
  },
  {
    q: 'What documents do I need to bring?',
    a: 'Required documents vary by certificate type. Please visit our office or call us for a complete checklist specific to your needs.'
  },
  {
    q: 'Can I apply online?',
    a: 'Yes! You can submit certificate requests through the forms on this page. Our office will contact you with further instructions and document requirements.'
  },
  {
    q: 'Is there a fee for these certificates?',
    a: 'Most certificates are free. Some services may have nominal fees (₹50-100). Details are available in the certificate descriptions above.'
  },
  {
    q: 'How can I track my application status?',
    a: "After submission, you'll receive a reference number via email. Call our office with this number to check the status of your application."
  },
  {
    q: 'Can someone else apply on my behalf?',
    a: 'Yes, authorized representatives can apply with a power of attorney or authorization letter along with required documents.'
  }
];
`;

// Inject into JS
jsContent = jsContent.replace('export default function Documents', jsFormsFaqs + '\\nexport default function Documents');
jsContent = jsContent.replace("import { Clock, CheckCircle2, FileText } from 'lucide-react';", "import { Clock, CheckCircle2, FileText, Triangle } from 'lucide-react';");

const newJsx = `
          <h2 className={styles.centeredTitle} style={{ marginTop: '5rem', marginBottom: '3rem' }}>Apply for Certificates</h2>
          
          <div className={styles.formsGrid}>
            {forms.map((form, idx) => (
              <div key={idx} className={styles.formCard}>
                <h3 className={styles.formTitle}>{form.title}</h3>
                <p className={styles.formDesc}>{form.desc}</p>
                <form className={styles.form}>
                  {form.fields.map((field, fIdx) => (
                    <div key={fIdx} className={styles.inputGroup}>
                      <label>{field.label} <span>*</span></label>
                      <input type="text" placeholder={field.placeholder} />
                    </div>
                  ))}
                  <button type="button" className={styles.submitBtn}>Submit Request</button>
                </form>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="section" style={{ padding: '4rem 2rem', backgroundColor: '#f9fafb', maxWidth: '100%' }}>
          <h2 className={styles.centeredTitle} style={{ marginBottom: '3rem' }}>Frequently Asked Questions</h2>
          <div className={styles.faqContainer}>
            {faqs.map((faq, idx) => (
              <div key={idx} className={styles.faqItem}>
                <div className={styles.faqQuestion}>
                  <span>{faq.q}</span>
                  <Triangle className={styles.faqIcon} size={16} fill="#ea580c" color="#ea580c" style={{ transform: 'rotate(0deg)' }} />
                </div>
                <div className={styles.faqAnswer}>
                  <p style={{marginBottom: 0}}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certificate Format */}
        <section className="section" style={{ padding: '4rem 2rem', maxWidth: '100%' }}>
          <h2 className={styles.centeredTitle} style={{ marginBottom: '1rem' }}>Certificate Format & Verification</h2>
          <p className={styles.text} style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 3rem auto' }}>
            All certificates issued by Gram Panchayat Kuchi are printed on official letterhead with the Sarpanch's signature and Gram Panchayat seal for complete authenticity and verification.
          </p>
          
          <div className={styles.certificateMockup}>
            <div className={styles.certInner}>
              <div className={styles.certInner2}>
                 <div className={styles.certHeader}>
                   <div className={styles.certLogo}>
                     <span>GRAM<br/>PANCHAYAT</span>
                   </div>
                   <div className={styles.certTitles}>
                      <h1>GRAM PANCHAYAUT,<br/>KUCH</h1>
                      <div className={styles.orangeBar}>GRAM PANCHAYIYANT LANNER ADJERESM<br/>Leglr. lA. 577245881</div>
                   </div>
                 </div>
                 
                 <h2 className={styles.certMainTitle}>OFFICIAL CERTIFICATE</h2>
                 <p className={styles.certDisclaimer}>This is a sample format for all government certificates issued by Gram Panchayat Kuchi</p>
                 
                 <p className={styles.certText}>
                   <strong>This is to certify that</strong> the person named below has been registered with Gram Panchayat Kuchi as per the government records and regulations.
                 </p>
                 
                 <div className={styles.certFields}>
                   <div className={styles.certField}><span className={styles.certLabel}>Name</span> <span className={styles.certLine}></span></div>
                   <div className={styles.certField}><span className={styles.certLabel}>Father/Husband Name</span> <span className={styles.certLine}></span></div>
                   <div className={styles.certField}><span className={styles.certLabel}>Date of Event</span> <span className={styles.certLine}></span></div>
                   <div className={styles.certField}><span className={styles.certLabel}>Address</span> <span className={styles.certLine}></span></div>
                 </div>
                 
                 <p className={styles.certText} style={{marginTop: '2rem'}}>
                   This certificate is issued under the authority of Gram Panchayat Kuchi and is valid throughout India for all official and legal purposes. The person holding this certificate is entitled to all benefits as per government schemes and policies.
                 </p>
                 
                 <div className={styles.certFooterLine}></div>
                 
                 <div className={styles.certSignatures}>
                   <div className={styles.certSealContainer}>
                      <span className={styles.sealLabel}>Official Seal</span>
                      <div className={styles.sealCircle}>
                         <span style={{fontSize: "0.80rem", lineHeight: 1.2}}>GRAM<br/>PANCHAYAT<br/>KUCHI</span>
                      </div>
                   </div>
                   <div className={styles.certSignContainer}>
                      <div className={styles.signatureScript}>Sarpanch</div>
                      <strong>Sarpanch (Head)</strong>
                      <span>Gram Panchayat Kuchi</span>
                   </div>
                   <div className={styles.certDateContainer}>
                      <span className={styles.dateLabel}>Issue Date</span>
                      <span className={styles.dateUnderline}>___/___/_____</span>
                      <span className={styles.dateFormat}>DD/MM/YYYY</span>
                   </div>
                 </div>
              </div>
            </div>
          </div>
          
          <div className={styles.verificationBox}>
            <h3 className={styles.verTitle}>Verification Details</h3>
            <p className={styles.text} style={{ marginBottom: 0 }}>
              Use the registration number printed on your certificate to verify its authenticity
              by contacting the Gram Panchayat Kuchi office directly or visiting the verification portal.
            </p>
          </div>
`;

jsContent = jsContent.replace('<h2 className={styles.centeredTitle} style={{ marginTop: \\'5rem\\', marginBottom: \\'1rem\\' }}>Apply for Certificates</h2>\\n        </section>', newJsx);
jsContent = jsContent.replace('<h2 className={styles.centeredTitle} style={{ marginTop: \\'5rem\\', marginBottom: \\'1rem\\' }}>Apply for Certificates</h2>\\n        </section>', newJsx);

const cssAddition = `

/* Forms Grid */
.formsGrid {
  display: flex;
  gap: 2rem;
  overflow-x: auto;
  padding-bottom: 2rem;
}

@media (min-width: 1024px) {
  .formsGrid {
    grid-template-columns: repeat(3, 1fr);
    display: grid;
    overflow-x: visible;
  }
}

.formCard {
  background: white;
  border: 1px solid var(--border-light);
  border-radius: 12px;
  padding: 2.5rem 2rem;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
  min-width: 320px;
}

.formTitle {
  font-size: 1.5rem;
  color: var(--primary-color);
  margin-bottom: 1rem;
}

.formDesc {
  font-size: 0.95rem;
  color: #4b5563;
  margin-bottom: 2rem;
  line-height: 1.5;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.inputGroup {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.inputGroup label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #1f2937;
}

.inputGroup label span {
  color: #ea580c;
}

.inputGroup input {
  padding: 0.75rem 1rem;
  border: 1px solid var(--border-light);
  border-radius: 8px;
  font-size: 0.9rem;
  font-family: inherit;
  background-color: #f9fafb;
}

.inputGroup input:focus {
  outline: none;
  border-color: var(--primary-color);
  background-color: white;
}

.submitBtn {
  margin-top: 1rem;
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.submitBtn:hover {
  opacity: 0.9;
}

/* FAQ */
.faqContainer {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faqItem {
  background: white;
  border: 1px solid var(--border-light);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
}

.faqQuestion {
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: var(--primary-color);
  cursor: pointer;
}

.faqAnswer {
  padding: 0 2rem 1.5rem 2rem;
  color: #4b5563;
  font-size: 0.95rem;
  line-height: 1.6;
}

/* Certificate Mockup */
.certificateMockup {
  background: white;
  border: 1px solid var(--border-light);
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
  max-width: 900px;
  margin: 0 auto;
}

.certInner {
  border: 4px solid #16a34a;
  padding: 4px;
}

.certInner2 {
  border: 1px solid #16a34a;
  padding: 3rem;
  position: relative;
}

.certHeader {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
}

.certLogo {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  border: 2px solid #1e3a8a;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1e3a8a;
  font-weight: bold;
  font-size: 0.7rem;
  text-align: center;
  flex-shrink: 0;
}

.certTitles {
  flex: 1;
  text-align: center;
}

.certTitles h1 {
  color: #16a34a;
  font-size: 2rem;
  letter-spacing: 2px;
  margin-bottom: 0.5rem;
}

.orangeBar {
  background-color: #f59e0b;
  color: white;
  padding: 0.5rem;
  font-weight: bold;
  letter-spacing: 1px;
}

.certMainTitle {
  text-align: center;
  color: #274f2b;
  font-size: 1.6rem;
  margin-bottom: 0.5rem;
  letter-spacing: 1px;
}

.certDisclaimer {
  text-align: center;
  color: #6b7280;
  font-style: italic;
  font-size: 0.9rem;
  margin-bottom: 3rem;
}

.certText {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #1f2937;
  margin-bottom: 2rem;
}

.certFields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 3rem;
  row-gap: 2rem;
  margin-bottom: 2rem;
  background-color: #f9fafb;
  padding: 2.5rem;
  border-radius: 8px;
}

.certField {
  display: flex;
  flex-direction: column;
}

.certLabel {
  font-size: 0.85rem;
  color: #4b5563;
  margin-bottom: 0.5rem;
}

.certLine {
  border-bottom: 1px dashed #9ca3af;
  height: 20px;
}

.certFooterLine {
  border-top: 2px solid #16a34a;
  margin: 3rem 0;
}

.certSignatures {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.certSealContainer, .certSignContainer, .certDateContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.sealLabel, .dateLabel {
  font-size: 0.85rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.sealCircle {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  border: 3px dashed #84cc16; /* Light green/yellow for seal */
  display: flex;
  align-items: center;
  justify-content: center;
  color: #16a34a;
  font-weight: bold;
  font-size: 0.75rem;
  text-align: center;
  background-color: #f0fdf4;
}

.signatureScript {
  font-family: 'Brush Script MT', cursive;
  font-size: 2rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.certSignContainer strong {
  font-size: 0.9rem;
  color: #1f2937;
}

.certSignContainer span {
  font-size: 0.8rem;
  color: #6b7280;
}

.dateUnderline {
  font-weight: bold;
  letter-spacing: 2px;
}

.dateFormat {
  font-size: 0.75rem;
  color: #9ca3af;
}

.verificationBox {
  background-color: #fff7ed;
  border: 1px solid #fed7aa;
  border-radius: 12px;
  padding: 2rem;
  max-width: 900px;
  margin: 3rem auto 0 auto;
}

.verTitle {
  color: #ea580c;
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .certHeader {
    flex-direction: column;
  }
  .certFields {
    grid-template-columns: 1fr;
  }
  .certSignatures {
    flex-direction: column;
    gap: 3rem;
    align-items: center;
  }
}
`;

fs.writeFileSync(jsPath, jsContent);
fs.writeFileSync(cssPath, cssContent + cssAddition);
