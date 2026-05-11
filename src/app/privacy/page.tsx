import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" effectiveDate="January 1, 2026">
      <p>
        This Privacy Policy describes how {brand.name} ("we", "us", "our") collects, uses, and shares
        information when you visit our website, apply for funding, or interact with us by phone,
        email, or text.
      </p>

      <h2>Information We Collect</h2>
      <p>We collect the following categories of information:</p>
      <ul className="list-disc pl-6">
        <li><strong>Business information:</strong> legal name, DBA, EIN, address, industry, time in business, monthly revenue.</li>
        <li><strong>Personal information of business owners:</strong> name, email, phone number, ownership percentage, estimated credit band.</li>
        <li><strong>Financial information:</strong> bank statements and account details you provide or authorize via aggregation services (e.g., Plaid).</li>
        <li><strong>Technical information:</strong> IP address, user agent, referring URL, UTM parameters, device identifiers.</li>
        <li><strong>Communication records:</strong> calls, texts, emails, and chat sessions with our team.</li>
      </ul>

      <h2>How We Use Information</h2>
      <ul className="list-disc pl-6">
        <li>To evaluate eligibility and route your application to funding partners whose criteria you match.</li>
        <li>To contact you about your application and offers (phone, email, SMS).</li>
        <li>To prevent fraud, comply with anti-money-laundering and "know your customer" obligations, and enforce our Terms.</li>
        <li>For internal analytics, product improvement, and aggregated reporting.</li>
      </ul>

      <h2>How We Share Information</h2>
      <p>
        We share information with vetted funding partners only as necessary to evaluate, originate,
        and service the financing you request. We also share information with service providers
        (hosting, analytics, communication, identity verification, fraud prevention) under contracts
        that restrict their use of your information to the services they perform for us.
      </p>
      <p>We do not sell your personal information.</p>

      <h2>Your Choices</h2>
      <p>
        You may opt out of marketing emails using the unsubscribe link in any message. To opt out
        of marketing SMS, reply STOP. To request access, correction, or deletion of your
        information, email <a href={`mailto:${brand.email}`}>{brand.email}</a>. Certain records
        must be retained for compliance purposes.
      </p>

      <h2>State-Specific Rights</h2>
      <p>
        Residents of California, Virginia, Colorado, Connecticut, Utah, and other states with
        comprehensive privacy laws have additional rights regarding their personal information,
        including the right to know, delete, correct, and opt out of certain processing. Contact
        us to exercise these rights.
      </p>

      <h2>Security</h2>
      <p>
        We use industry-standard administrative, technical, and physical safeguards to protect
        your information, including TLS encryption in transit, encryption at rest, and tokenized
        storage of sensitive identifiers.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${brand.email}`}>{brand.email}</a> or
        write to us via the address listed on our Contact page.
      </p>
    </LegalPage>
  );
}
