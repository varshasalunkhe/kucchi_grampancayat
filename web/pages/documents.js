import React, { useState } from 'react';
import axios from "axios";
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Clock, CheckCircle2, FileText, ChevronDown } from 'lucide-react';
import styles from '../styles/Documents.module.css';

const documents = [
  {
    title: 'Birth Certificate',
    desc: 'Official government certificate documenting the birth of a child',
    time: '7-10 working days',
    fee: 'Free',
    required: [
      'Date of birth',
      "Father's name",
      "Mother's name",
      'Address proof'
    ]
  },
  {
    title: 'Death Certificate',
    desc: 'Legal document issued to record the death of a person',
    time: '3-5 working days',
    fee: 'Free',
    required: [
      'Date of death',
      "Deceased person's details",
      'Witness information',
      'Medical certificate'
    ]
  },
  {
    title: 'Marriage Certificate',
    desc: 'Official certification of marriage registration',
    time: '7-14 working days',
    fee: 'Free',
    required: [
      'Marriage date',
      'Bride and groom details',
      'Witness names',
      'Marriage registration number'
    ]
  },
  {
    title: 'Caste Certificate',
    desc: 'Document certifying the caste for eligibility in reserved category schemes',
    time: '15-20 working days',
    fee: 'Free',
    required: [
      'Identity proof',
      'Caste affidavit',
      'Address proof',
      'Genealogical details'
    ]
  },
  {
    title: 'Residence Certificate',
    desc: 'Proof of residence for utility connections and official purposes',
    time: '5-7 working days',
    fee: '₹50-100',
    required: [
      'Residential proof',
      'Identity proof',
      'Ration card',
      'Electricity bill'
    ]
  },
  {
    title: 'Income Certificate',
    desc: 'Document certifying annual income for scholarship and loan applications',
    time: '10-15 working days',
    fee: 'Free',
    required: [
      'Land/property documents',
      'Income proof',
      'Identity proof',
      'Tax returns'
    ]
  }
];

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

export default function Documents() {
  const handleSubmit = async (e, type) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const data = {
      document_type: type,
      name: formData.get("name"),
      email: formData.get("email")
    };

    try {
      await axios.post("http://localhost:5000/documents", data);
      alert("Document request submitted successfully!");
      e.target.reset();
    } catch (error) {
      console.error(error);
      alert("Error submitting request");
    }
  };

  return (
    <>
      <Head>
        <title>Government Documents | Kuchi Village</title>
        <meta name="description" content="Apply for official certificates and documents issued by Gram Panchayat Kuchi" />
      </Head>

      <main>
        <Navbar />

        {/* Intro Section */}
        <section className={styles.introSection}>
          <div className="section" style={{ padding: '4rem 2rem' }}>
            <h1 className={styles.pageTitle}>Government Documents & Certificates</h1>
            <p className={styles.pageSubtitle}>
              Apply for official certificates and documents issued by Gram Panchayat Kuchi. Fast<br />
              processing, transparent fees, and complete support.
            </p>
          </div>
        </section>

        {/* Info Section */}
        <section className="section" style={{ padding: '4rem 2rem' }}>
          <div className={styles.infoContainer}>
            <div className={styles.infoContent}>
              <h2 className={styles.sectionTitle}>Available Certificates & Documents</h2>
              <p className={styles.text}>
                Gram Panchayat Kuchi provides various official government documents and
                certificates required for education, employment, government schemes, and
                other official purposes.
              </p>
              <p className={styles.text}>
                All documents are issued in accordance with government regulations and are
                valid throughout India. Our efficient system ensures quick processing while
                maintaining accuracy and legitimacy.
              </p>

              <div className={styles.alertCard}>
                <div className={styles.alertIcon}>ⓘ</div>
                <div className={styles.alertText}>
                  <strong>Quick Tip:</strong> Prepare your documents in advance and fill the application form completely for faster processing.
                </div>
              </div>
            </div>

            <div className={styles.imageContainer}>
              <div className={styles.imageWrapper}>
                <img src="/images/certificate.png" alt="Official Certificate Illustration" className={styles.certImage} />
              </div>
            </div>
          </div>
        </section>

        {/* Documents Grid */}
        <section className="section" style={{ padding: '0 2rem 4rem 2rem' }}>
          <h2 className={styles.centeredTitle}>All Available Documents</h2>

          <div className={styles.grid}>
            {documents.map((doc, idx) => (
              <div key={idx} className={styles.docCard}>
                <div className={styles.docHeader}>
                  <h3 className={styles.docTitle}>{doc.title}</h3>
                  <FileText className={styles.docIcon} size={24} />
                </div>

                <p className={styles.docDesc}>{doc.desc}</p>

                <div className={styles.stats}>
                  <div className={styles.statLine}>
                    <Clock size={18} className={styles.statIcon} />
                    <div>
                      <span className={styles.statLabel}>Processing Time</span>
                      <span className={styles.statValue}>{doc.time}</span>
                    </div>
                  </div>

                  <div className={styles.statLine}>
                    <CheckCircle2 size={18} className={styles.statIcon} />
                    <div>
                      <span className={styles.statLabel}>Fee</span>
                      <span className={styles.statValue}>{doc.fee}</span>
                    </div>
                  </div>
                </div>

                <div className={styles.requiredSection}>
                  <p className={styles.requiredTitle}>Required Documents:</p>
                  <ul className={styles.requiredList}>
                    {doc.required.map((req, rIdx) => (
                      <li key={rIdx}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <h2 className={styles.centeredTitle} style={{ marginTop: '5rem', marginBottom: '3rem' }}>Apply for Certificates</h2>

          <div className={styles.formsGrid}>
            {forms.map((form, idx) => (
              <div key={idx} className={styles.formCard}>
                <h3 className={styles.formTitle}>{form.title}</h3>
                <p className={styles.formDesc}>{form.desc}</p>
                <form
                  className={styles.form}
                  onSubmit={(e) => handleSubmit(e, form.title)}
                >
                  {form.fields.map((field, fIdx) => (
                    <div key={fIdx} className={styles.inputGroup}>
                      <label>{field.label} <span>*</span></label>
                      {field.label.toLowerCase().includes('email') ? (
                        <input
                          type="email"
                          name="email"
                          placeholder={field.placeholder}
                          required
                        />
                      ) : (
                        <input
                          type="text"
                          name="name"
                          placeholder={field.placeholder}
                          required
                        />
                      )}
                    </div>
                  ))}
                  <button type="submit" className={styles.submitBtn}>Submit Request</button>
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
                  <ChevronDown className={styles.faqIcon} size={20} color="#ea580c" />
                </div>
                <div className={styles.faqAnswer}>
                  <p style={{ marginBottom: 0 }}>{faq.a}</p>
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
                    <span>GRAM<br />PANCHAYAT</span>
                  </div>
                  <div className={styles.certTitles}>
                    <h1>GRAM PANCHAYAT,<br />KUCHI</h1>
                    <div className={styles.orangeBar}>GRAM PANCHAYAT OFFICE<br />Sangli, MH 415510</div>
                  </div>
                </div>

                <h2 className={styles.certMainTitle}>OFFICIAL CERTIFICATE</h2>
                <p className={styles.certDisclaimer}>This is a sample format for all government certificates issued by Gram Panchayat Kuchi</p>

                <p className={styles.certText} style={{ marginBottom: '2rem' }}>
                  <strong>This is to certify that</strong> the person named below has been registered with Gram Panchayat Kuchi as per the government records and regulations.
                </p>

                <div className={styles.certFields}>
                  <div className={styles.certField}><span className={styles.certLabel}>Name</span> <span className={styles.certLine}></span></div>
                  <div className={styles.certField}><span className={styles.certLabel}>Father/Husband Name</span> <span className={styles.certLine}></span></div>
                  <div className={styles.certField}><span className={styles.certLabel}>Date of Event</span> <span className={styles.certLine}></span></div>
                  <div className={styles.certField}><span className={styles.certLabel}>Address</span> <span className={styles.certLine}></span></div>
                </div>

                <p className={styles.certText} style={{ marginTop: '2rem' }}>
                  This certificate is issued under the authority of Gram Panchayat Kuchi and is valid throughout India for all official and legal purposes. The person holding this certificate is entitled to all benefits as per government schemes and policies.
                </p>

                <div className={styles.certFooterLine}></div>

                <div className={styles.certSignatures}>
                  <div className={styles.certSealContainer}>
                    <span className={styles.sealLabel}>Official Seal</span>
                    <div className={styles.sealCircle}>
                      <span style={{ fontSize: "0.80rem", lineHeight: 1.2 }}>GRAM<br />PANCHAYAT<br />KUCHI</span>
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

          <div className={styles.verifDetailsBox}>
            <h3 className={styles.verifDetailsTitle}>Verification Details</h3>
            <div className={styles.verifGrid}>
              <div className={styles.verifRow}><strong>Certificate Registration Number:</strong> Will be provided at the time of issue</div>
              <div className={styles.verifRow}><strong>Verification Method:</strong> Call Gram Panchayat office with certificate number</div>
              <div className={styles.verifRow}><strong>Validity:</strong> Lifelong (unless specifically mentioned otherwise)</div>
              <div className={styles.verifRow}><strong>Authenticity Mark:</strong> Official Gram Panchayat Seal and Sarpanch Signature</div>
              <div className={styles.verifRow}><strong>Contact for Verification:</strong> +91 98765 43210 | info@kuchigp.gov.in</div>
            </div>
          </div>

          <div className={styles.authCardsGrid}>
            <div className={styles.authCard}>
              <CheckCircle2 className={styles.authCardIcon} size={20} fill="#ea580c" color="white" />
              <div className={styles.authCardContent}>
                <h4>Official Letterhead</h4>
                <p>Printed on authentic Gram Panchayat official letterhead with address and contact details</p>
              </div>
            </div>
            <div className={styles.authCard}>
              <CheckCircle2 className={styles.authCardIcon} size={20} fill="#ea580c" color="white" />
              <div className={styles.authCardContent}>
                <h4>Sarpanch Signature</h4>
                <p>All certificates bear the authorized signature of the Sarpanch (Head) of the Gram Panchayat</p>
              </div>
            </div>
            <div className={styles.authCard}>
              <CheckCircle2 className={styles.authCardIcon} size={20} fill="#ea580c" color="white" />
              <div className={styles.authCardContent}>
                <h4>Official Seal & Stamp</h4>
                <p>Embossed or printed official seal of Gram Panchayat Kuchi for complete authenticity</p>
              </div>
            </div>
          </div>

          <div className={styles.howToVerifyBox}>
            <h3 className={styles.howToVerifyTitle}>How to Verify a Certificate</h3>
            <div className={styles.howToVerifyList}>
              <div className={styles.howToVerifyItem}><strong>1. Check the seal:</strong> Look for the official Gram Panchayat seal impression</div>
              <div className={styles.howToVerifyItem}><strong>2. Verify signature:</strong> The certificate should be signed by the Sarpanch</div>
              <div className={styles.howToVerifyItem}><strong>3. Call to confirm:</strong> Contact us with the certificate registration number</div>
              <div className={styles.howToVerifyItem}><strong>4. Visit office:</strong> Come to Gram Panchayat office for in-person verification</div>
            </div>
          </div>

          <div className={styles.needMoreHelp}>
            <h3 className={styles.needHelpTitle}>Need More Help?</h3>
            <p className={styles.needHelpDesc}>If you have questions about certificate requirements or the application process, please contact us directly.</p>
            <div className={styles.needHelpActions}>
              <a href="/visitors" className={styles.btnPrimary}>Call Us</a>
              <a href="/visitors" className={styles.btnSecondary}>Contact Form</a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
