import React from "react";
import "./PolicyPage.css";
import { Helmet } from "react-helmet-async";


const PolicyPage = () => {
  return (
    <>
    <Helmet>
        <title>Privacy Policy & Terms | Shinde Stainless Steel</title>
        <meta
          name="description"
          content="Read the privacy policy and terms & conditions of Shinde Stainless Steel to understand how we handle your data, cookies, rights, and service usage."
        />
        <meta
          name="keywords"
          content="privacy policy, terms and conditions, data usage, cookies, Shinde Stainless Steel"
        />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <meta property="og:title" content="Privacy Policy & Terms | Shinde Stainless Steel" />
        <meta
          property="og:description"
          content="Learn how Shinde Stainless Steel protects your data, uses cookies, and the terms of using our website."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/policy" />
      </Helmet>
    <div className="policy-page">
      <h1>Privacy Policy</h1>
      <p><strong>Last Updated:</strong> June 23, 2025</p>

      <section>
        <h2>1. Information We Collect</h2>
        <p>We may collect your name, phone, email, IP address, and browsing data to help improve our services.</p>
      </section>

      <section>
        <h2>2. How We Use Your Data</h2>
        <ul>
          <li>Respond to inquiries and send quotes</li>
          <li>Improve website and services</li>
          <li>Send updates or promotions (only with consent)</li>
        </ul>
      </section>

      <section>
        <h2>3. Data Sharing</h2>
        <p>We do not sell your data. Data may be shared only with trusted providers or if legally required.</p>
      </section>

      <section>
        <h2>4. Cookies</h2>
        <p>We use cookies for performance, analytics, and personalization. You can disable them in browser settings.</p>
      </section>

      <section>
        <h2>5. Security</h2>
        <p>Your data is secured with encryption and access controls.</p>
      </section>

      <section>
        <h2>6. Your Rights</h2>
        <p>You may access, correct, or delete your data by emailing us at: <strong>shivrajshinde394@gmail.com</strong></p>
      </section>

      <section>
        <h2>7. Changes</h2>
        <p>We may update this policy anytime. Changes will be posted here.</p>
      </section>

      <hr />

      <h1>Terms & Conditions</h1>
      <p><strong>Last Updated:</strong> June 23, 2025</p>

      <section>
        <h2>1. Website Use</h2>
        <p>This site is for information only. Unauthorized use is prohibited.</p>
      </section>

      <section>
        <h2>2. Product Info</h2>
        <p>Specs and prices may change without notice. Images are for representation only.</p>
      </section>

      <section>
        <h2>3. Pricing & Quotes</h2>
        <p>All prices are indicative. Final cost is based on inquiry or contract.</p>
      </section>

      <section>
        <h2>4. Intellectual Property</h2>
        <p>All logos, texts, and images belong to our company. Do not copy without permission.</p>
      </section>

      <section>
        <h2>5. External Links</h2>
        <p>We are not responsible for third-party websites or their policies.</p>
      </section>

      <section>
        <h2>6. Limitation of Liability</h2>
        <p>We are not liable for any damages arising from your use of this site.</p>
      </section>

      <section>
        <h2>7. Governing Law</h2>
        <p>These terms are governed by Indian law and courts of your local jurisdiction.</p>
      </section>

      <div className="credits">
        <p>🔒 Built by <strong>Vikas Ranjave</strong></p>
        <p>🧑‍💼 Owned by <strong>Shivraj Shinde</strong></p>
      </div>
    </div>
    </>
  );
};

export default PolicyPage;
