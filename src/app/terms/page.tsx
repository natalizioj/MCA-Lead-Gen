import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "Terms of Use" };

export default function Page() {
  return (
    <LegalPage title="Terms of Use" effectiveDate="January 1, 2026">
      <p>
        These Terms of Use govern your access to and use of the {brand.name} website and services.
        By accessing the site or submitting an application, you agree to these Terms.
      </p>

      <h2>Service Description</h2>
      <p>
        {brand.name} is a small-business financing marketplace. We are not a lender. Loan, advance,
        and line-of-credit offers are made by independent, vetted funders. Approval, terms, rates,
        and fees are determined by those funders and depend on creditworthiness and business
        performance.
      </p>

      <h2>Eligibility</h2>
      <p>
        You must be at least 18 years old, a resident of the United States, and an authorized
        signatory of the business you are applying for. Applications submitted on behalf of
        another person or business without authorization are prohibited.
      </p>

      <h2>Application Accuracy</h2>
      <p>
        You represent that all information provided is accurate, current, and complete. We may
        verify any information you provide using third-party services and may decline or rescind
        offers based on those verifications.
      </p>

      <h2>No Guarantee</h2>
      <p>
        Submitting an application does not guarantee approval, funding, or any particular terms.
        We make no representations about specific amounts, rates, or speed of funding outside of
        a signed funding agreement.
      </p>

      <h2>Fees</h2>
      <p>
        Applying is free. {brand.name} is compensated by funder partners when a deal closes. We
        will disclose any consumer-paid fees before you sign a funding agreement.
      </p>

      <h2>Communications</h2>
      <p>
        See our <a href="/tcpa-consent">TCPA Consent</a> for the terms under which we may contact
        you by phone, text, and email.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        All content on this site is the property of {brand.name} or its licensors and is protected
        by copyright, trademark, and other intellectual property laws.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, {brand.name} is not liable for indirect, incidental,
        special, consequential, or punitive damages arising out of your use of the site or services.
      </p>

      <h2>Governing Law</h2>
      <p>
        These Terms are governed by the laws of the state in which {brand.name} maintains its
        principal place of business, without regard to conflict-of-law principles.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these Terms from time to time. Continued use after changes are posted
        constitutes acceptance.
      </p>
    </LegalPage>
  );
}
