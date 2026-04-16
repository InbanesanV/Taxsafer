import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-xl font-heading font-bold text-dark dark:text-white mb-3">{title}</h2>
    <div className="text-textgray dark:text-gray-400 text-sm leading-relaxed space-y-3">{children}</div>
  </div>
);

const Terms = () => {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-dark to-dark-800 pt-24 pb-12">
        <div className="container-custom text-center">
          <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText size={24} className="text-purple-400" />
          </div>
          <h1 className="text-4xl font-heading font-bold text-white mb-3">Terms & Conditions</h1>
          <p className="text-gray-400 text-sm">Last updated: April 1, 2025</p>
        </div>
      </section>

      <section className="section-padding bg-background dark:bg-dark">
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-8 md:p-10 border border-gray-100 dark:border-dark-700"
          >
            <p className="text-sm text-textgray dark:text-gray-400 leading-relaxed mb-8">
              Please read these Terms and Conditions carefully before using the TaxSafar platform. By accessing or using our services, you agree to be bound by these terms. If you disagree with any part, please do not use our services.
            </p>

            <Section title="1. Acceptance of Terms">
              <p>
                By creating an account, subscribing to our services, or using any part of the TaxSafar platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions and our Privacy Policy.
              </p>
            </Section>

            <Section title="2. Description of Services">
              <p>TaxSafar provides the following services:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Income Tax Return (ITR) filing and advisory</li>
                <li>GST registration, returns filing, and compliance</li>
                <li>Company, LLP, and OPC registration</li>
                <li>Trademark and intellectual property filing</li>
                <li>TDS computation and return filing</li>
                <li>Virtual accounting and bookkeeping</li>
                <li>Loan assistance and documentation</li>
                <li>Financial planning and investment advisory</li>
                <li>Startup compliance and DPIIT registration</li>
              </ul>
            </Section>

            <Section title="3. User Responsibilities">
              <p>You agree to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Provide accurate, complete, and truthful information for all services</li>
                <li>Inform us immediately of any changes to provided information</li>
                <li>Not use our services for any unlawful purpose or tax evasion</li>
                <li>Maintain the confidentiality of your account credentials</li>
                <li>Pay all applicable fees in a timely manner</li>
              </ul>
            </Section>

            <Section title="4. Fees and Payment">
              <p>
                Service fees are as published on our website and specified in individual service agreements. Fees are due at the time of service engagement unless otherwise agreed. Government fees (filing fees, stamp duty, etc.) are charged separately and are non-refundable.
              </p>
              <p>
                We accept payment via UPI, credit/debit cards, and bank transfer. All prices are inclusive of applicable GST unless stated otherwise.
              </p>
            </Section>

            <Section title="5. Refund Policy">
              <p>
                Refunds are considered on a case-by-case basis:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Full refund if service cannot be initiated due to reasons within our control</li>
                <li>Partial refund proportionate to work completed if service is cancelled midway</li>
                <li>No refund once filing/registration has been submitted to government authorities</li>
                <li>Government fees and charges are non-refundable under any circumstances</li>
              </ul>
            </Section>

            <Section title="6. Limitation of Liability">
              <p>
                TaxSafar's liability shall be limited to the fees paid for the specific service in question. We are not liable for:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Penalties arising from incorrect information provided by the client</li>
                <li>Delays caused by government processing times or system outages</li>
                <li>Indirect, incidental, or consequential damages</li>
                <li>Actions taken based on our advisory services</li>
              </ul>
            </Section>

            <Section title="7. Intellectual Property">
              <p>
                All content, trademarks, service marks, and logos on the TaxSafar platform are our exclusive property. You may not reproduce, distribute, or create derivative works without our express written permission.
              </p>
            </Section>

            <Section title="8. Confidentiality">
              <p>
                Both parties agree to maintain strict confidentiality of all information shared. We implement robust security measures to protect your data. You agree not to share our proprietary methodologies, processes, or internal documents.
              </p>
            </Section>

            <Section title="9. Dispute Resolution">
              <p>
                Any disputes arising from these terms shall first be attempted to be resolved through good-faith negotiation. If unresolved within 30 days, disputes shall be submitted to arbitration in Rajasthan, India, in accordance with the Arbitration and Conciliation Act, 1996.
              </p>
            </Section>

            <Section title="10. Governing Law">
              <p>
                These Terms and Conditions are governed by and construed in accordance with the laws of India. Any legal proceedings shall be subject to the exclusive jurisdiction of courts in Rajasthan, India.
              </p>
            </Section>

            <Section title="11. Changes to Terms">
              <p>
                We reserve the right to modify these terms at any time. Changes become effective upon posting to our website. Continued use of our services after changes constitutes acceptance. We will notify you of material changes via email.
              </p>
            </Section>

            <Section title="12. Contact Information">
              <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                <p><strong className="text-dark dark:text-white">TaxSafar Legal Team</strong></p>
                <p>Email: legal@taxsafar.com</p>
                <p>Phone: +91 97848 18899</p>
                <p>Address: Rajasthan, India</p>
              </div>
            </Section>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
