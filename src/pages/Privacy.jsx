import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-xl font-heading font-bold text-dark dark:text-white mb-3">{title}</h2>
    <div className="text-textgray dark:text-gray-400 text-sm leading-relaxed space-y-3">{children}</div>
  </div>
);

const Privacy = () => {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-dark to-dark-800 pt-24 pb-12">
        <div className="container-custom text-center">
          <div className="w-12 h-12 bg-primary-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield size={24} className="text-primary-400" />
          </div>
          <h1 className="text-4xl font-heading font-bold text-white mb-3">Privacy Policy</h1>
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
              At TaxSafar ("we," "our," or "us"), we are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>

            <Section title="1. Information We Collect">
              <p>We collect information that you provide directly to us, including:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Personal identification information (name, PAN, Aadhaar number)</li>
                <li>Contact information (email address, phone number, postal address)</li>
                <li>Financial information (income details, bank statements, investment data)</li>
                <li>Business information (company name, GST number, turnover)</li>
                <li>Documents uploaded for service processing</li>
              </ul>
              <p>We also collect information automatically including IP address, browser type, operating system, and usage data.</p>
            </Section>

            <Section title="2. How We Use Your Information">
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Provide, operate, and maintain our tax and compliance services</li>
                <li>Process transactions and send related information</li>
                <li>Communicate with you about service updates and promotions</li>
                <li>Comply with legal obligations and regulatory requirements</li>
                <li>Improve our services and develop new products</li>
                <li>Detect and prevent fraudulent transactions</li>
              </ul>
            </Section>

            <Section title="3. Sharing of Information">
              <p>We do not sell, trade, or otherwise transfer your personal information to outside parties except:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>With your explicit consent</li>
                <li>To government authorities as required by law (Income Tax, GST departments)</li>
                <li>To trusted service providers who assist in our operations under strict confidentiality agreements</li>
                <li>To protect the rights and safety of TaxSafar, our clients, or others</li>
              </ul>
            </Section>

            <Section title="4. Data Security">
              <p>
                We implement bank-grade security measures to protect your information:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>256-bit SSL/TLS encryption for all data transmission</li>
                <li>Encrypted storage for sensitive documents</li>
                <li>Role-based access controls for our team members</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Signed NDAs with all team members handling client data</li>
              </ul>
            </Section>

            <Section title="5. Data Retention">
              <p>
                We retain your personal information for as long as necessary to provide our services and comply with legal obligations. Tax-related records are retained for a minimum of 8 years as required by Indian tax laws. You may request deletion of your account data at any time, subject to legal retention requirements.
              </p>
            </Section>

            <Section title="6. Your Rights">
              <p>You have the right to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Access and review your personal information</li>
                <li>Correct inaccurate or incomplete data</li>
                <li>Request deletion of your data (subject to legal requirements)</li>
                <li>Opt out of marketing communications</li>
                <li>File a complaint with relevant data protection authorities</li>
              </ul>
            </Section>

            <Section title="7. Cookies">
              <p>
                We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie settings through your browser preferences. Disabling cookies may affect some features of our website.
              </p>
            </Section>

            <Section title="8. Third-Party Links">
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy practices of these sites and encourage you to review their privacy policies.
              </p>
            </Section>

            <Section title="9. Changes to This Policy">
              <p>
                We may update this Privacy Policy from time to time. We will notify you of significant changes via email or prominent notice on our website. Your continued use of our services after changes constitutes acceptance of the revised policy.
              </p>
            </Section>

            <Section title="10. Contact Us">
              <p>
                If you have questions or concerns about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl mt-2">
                <p><strong className="text-dark dark:text-white">TaxSafar Privacy Team</strong></p>
                <p>Email: privacy@taxsafar.com</p>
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

export default Privacy;
