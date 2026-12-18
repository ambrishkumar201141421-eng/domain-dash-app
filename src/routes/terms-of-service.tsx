import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/LegalPage";
const title = "Terms of Service — Campus Hustle";
const description =
  "Draft terms covering college accounts, campus tasks, offline rewards, moderation and responsible use of Campus Hustle.";
export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terms,
});
function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      summary="The responsibilities that help a free, student-led campus community work for everyone."
    >
      <LegalSection title="1. About these draft terms">
        <p>
          Campus Hustle connects college students for everyday help, activities and peer
          collaboration. It is not a college authority, employer, payment processor or guarantee of
          another student’s work. These draft terms require approval before adoption as a binding
          agreement.
        </p>
      </LegalSection>
      <LegalSection title="2. Eligibility and your account">
        <p>
          Use your own official college email and complete email verification. Keep your college
          affiliation and profile accurate. Maintain one account per student; do not impersonate
          anyone, share credentials, create duplicate accounts to evade restrictions or bypass
          college verification.
        </p>
        <p>
          You must be legally able to use the service under applicable law. Any minimum-age policy
          and arrangements for students below that age must be confirmed before these terms are
          adopted.
        </p>
      </LegalSection>
      <LegalSection title="3. Free access">
        <p>
          Campus Hustle is free for students. There are no subscriptions, premium memberships,
          advertisements or paid platform features. Optional rewards agreed between students are not
          platform charges.
        </p>
      </LegalSection>
      <LegalSection title="4. Posting and joining tasks">
        <ul>
          <li>
            Post genuine, lawful requests with accurate details, timing, location and compensation,
            if any.
          </li>
          <li>
            Clarify scope, deadlines and expectations before accepting work or joining an activity.
          </li>
          <li>
            Use the app’s request and acceptance controls. Respect a declined or withdrawn request.
          </li>
          <li>
            Use private task chat only when the app permits it. Do not try to access another
            conversation or bypass restrictions.
          </li>
          <li>
            Mark work complete only after it is actually done and verified through the app’s
            completion process. Never disclose or demand a handover code early.
          </li>
          <li>
            Follow your college’s rules, including academic integrity. Study support is not
            permission for cheating, proxy attendance or exam misconduct.
          </li>
        </ul>
      </LegalSection>
      <LegalSection title="5. Offline rewards and arrangements">
        <p>
          Students must agree any reward, reimbursement, exchange or unpaid arrangement clearly with
          one another. Payment, if applicable, happens offline or through an independently chosen
          service. Campus Hustle does not collect, hold, transfer or guarantee these payments and
          does not provide escrow or a refund mechanism.
        </p>
        <p>
          Do not share banking passwords, OTPs or UPI PINs. Do not pay for suspicious offers. Each
          participant remains responsible for their own arrangements and any applicable obligations.
        </p>
      </LegalSection>
      <LegalSection title="6. Acceptable use and content">
        <p>
          Follow the <Link to="/community-guidelines">Community Guidelines</Link>. No harassment,
          discrimination, scams, illegal tasks, spam, inappropriate content, privacy violations or
          attempts to compromise the service. You are responsible for what you post and must have
          permission to share it.
        </p>
        <p>
          Your content is used to display and operate the features you choose to use, coordinate
          participants and review reports. Do not copy or disclose private messages or personal
          information without permission.
        </p>
      </LegalSection>
      <LegalSection title="7. Moderation, suspension and termination">
        <p>
          Campus Hustle can restrict account access, review reports and suspend accounts for
          violations. Depending on severity, restrictions may be temporary or permanent. Do not
          evade a restriction through another account.
        </p>
        <p>
          Reports should be factual and made in good faith. Account restriction is not the same as
          deleting all associated records. The formal appeal and account-closure channels still need
          to be published.
        </p>
      </LegalSection>
      <LegalSection title="8. Safety and availability">
        <p>
          College email verification and ratings help provide context, but do not guarantee
          identity, reliability, safety or task quality. Use your judgement and choose appropriate
          meeting places. Contact campus security or local emergency services for urgent danger;
          Campus Hustle is not an emergency service.
        </p>
        <p>
          Features may be unavailable due to maintenance, faults or other interruptions. The service
          does not promise uninterrupted availability or a particular outcome from a task or
          connection.
        </p>
      </LegalSection>
      <LegalSection title="9. Disputes and liability">
        <p>
          Try to resolve disagreements respectfully in the relevant private conversation. Preserve
          relevant evidence and report misconduct using the app’s reporting controls. Campus Hustle
          can review policy violations but does not guarantee resolution of student payment or
          performance disputes.
        </p>
        <p>
          To the extent permitted by applicable law, Campus Hustle does not guarantee other
          students’ conduct, work or offline arrangements. Nothing in these draft terms excludes
          liability or rights that cannot lawfully be excluded. The final liability wording, legal
          operator, governing-law and dispute-resolution provisions require legal review; no
          mandatory arbitration or exclusive court location is imposed by this draft.
        </p>
      </LegalSection>
      <LegalSection title="10. Changes and contact">
        <p>
          Approved terms should identify their effective date and how material changes are notified.
          Until adoption, this is a review draft. Read the{" "}
          <Link to="/privacy-policy">Privacy Policy</Link> for data practices and{" "}
          <Link to="/contact">Contact Us</Link> for the current contact status.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
