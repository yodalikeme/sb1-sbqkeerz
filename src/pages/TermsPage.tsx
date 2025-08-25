import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FileText, AlertTriangle, Shield, Eye } from 'lucide-react';

export const TermsPage: React.FC = () => {
  const paths = [
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb paths={paths} />
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FileText className="h-12 w-12 text-teal-600 mr-4" />
            <h1 className="text-3xl font-bold text-teal-800">Terms & Conditions</h1>
          </div>
          <p className="text-gray-600">
            Last updated: {new Date().toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
          {/* Important Notice */}
          <div className="bg-red-50 border-l-4 border-red-400 p-6">
            <div className="flex items-start">
              <AlertTriangle className="h-6 w-6 text-red-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-red-800 mb-2">Important Disclaimer</h3>
                <p className="text-red-700">
                  SA Lotto Results is an independent information service and is NOT affiliated with, endorsed by, or connected to the National Lottery of South Africa, Ithuba Holdings, or any official lottery operator. We provide lottery results and analysis for informational purposes only.
                </p>
              </div>
            </div>
          </div>

          {/* 1. Acceptance of Terms */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">1. Acceptance of Terms</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                By accessing and using SA Lotto Results ("the Service", "our website", "we", "us"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
              <p className="text-gray-700 leading-relaxed">
                These terms apply to all visitors, users, and others who access or use the service.
              </p>
            </div>
          </section>

          {/* 2. Description of Service */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">2. Description of Service</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                SA Lotto Results provides:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Lottery results and draw information for South African lottery games</li>
                <li>Historical lottery data and statistics</li>
                <li>Analysis tools and calculators</li>
                <li>Number frequency analysis and trends</li>
                <li>Educational content about lottery games</li>
              </ul>
              <p className="text-gray-700 leading-relaxed">
                We do not sell lottery tickets, process payments, or handle prize claims. For official lottery business, contact authorized retailers or the National Lottery directly.
              </p>
            </div>
          </section>

          {/* 3. Accuracy of Information */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">3. Accuracy of Information</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                While we strive to provide accurate and up-to-date lottery results and information, we cannot guarantee the accuracy, completeness, or timeliness of all data presented on our website.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>Users should always verify results with official sources before making any decisions based on information from our website.</strong>
              </p>
              <p className="text-gray-700 leading-relaxed">
                We are not responsible for any losses, damages, or consequences arising from the use of information provided on our website.
              </p>
            </div>
          </section>

          {/* 4. User Conduct */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">4. User Conduct</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                You agree not to use the service to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Violate any applicable laws or regulations</li>
                <li>Transmit any harmful, threatening, or offensive content</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the service or servers</li>
                <li>Use automated systems to access the service without permission</li>
                <li>Reproduce, distribute, or create derivative works without authorization</li>
              </ul>
            </div>
          </section>

          {/* 5. Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">5. Intellectual Property</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                The service and its original content, features, and functionality are owned by SA Lotto Results and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Lottery results and draw data are factual information in the public domain. However, our presentation, analysis, and compilation of this data is protected by copyright.
              </p>
            </div>
          </section>

          {/* 6. Disclaimers */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">6. Disclaimers</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>The information on this website is provided on an "as is" basis.</strong> To the fullest extent permitted by law, we exclude:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>All representations, warranties, and conditions relating to this website</li>
                <li>All liability for any direct, indirect, or consequential loss or damage</li>
                <li>Any guarantee of accuracy, completeness, or timeliness of information</li>
              </ul>
              <p className="text-gray-700 leading-relaxed">
                We are not responsible for the content of external websites linked from our site.
              </p>
            </div>
          </section>

          {/* 7. Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">7. Limitation of Liability</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                In no event shall SA Lotto Results, its directors, employees, partners, agents, suppliers, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the service.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our total liability to you for all claims arising from or relating to the service shall not exceed the amount you paid us, if any, for using the service.
              </p>
            </div>
          </section>

          {/* 8. Responsible Gaming */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">8. Responsible Gaming</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                We promote responsible gaming and encourage users to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Play within their means and set spending limits</li>
                <li>View lottery games as entertainment, not investment opportunities</li>
                <li>Understand that the odds of winning are very low</li>
                <li>Seek help if gambling becomes a problem</li>
              </ul>
              <p className="text-gray-700 leading-relaxed">
                If you or someone you know has a gambling problem, please contact the National Responsible Gambling Programme at 0800 006 008.
              </p>
            </div>
          </section>

          {/* 9. Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">9. Changes to Terms</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                We reserve the right to modify or replace these terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Your continued use of the service after any changes constitutes acceptance of the new terms.
              </p>
            </div>
          </section>

          {/* 10. Contact Information */}
          <section>
            <h2 className="text-2xl font-bold text-teal-800 mb-4">10. Contact Information</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                If you have any questions about these Terms & Conditions, please contact us at:
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700">
                  <strong>Email:</strong> legal@salottoresults.co.za<br />
                  <strong>Subject:</strong> Terms & Conditions Inquiry
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};