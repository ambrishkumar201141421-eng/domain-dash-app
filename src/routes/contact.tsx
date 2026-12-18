import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/LegalPage";
const title = "Contact Us — Campus Hustle";
const description =
  "Campus Hustle’s website, India location, contact-channel status and existing in-app reporting options.";
export const Route = createFileRoute("/contact")({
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
  component: Contact,
});
function Contact() {
  return (
    <LegalPage
      title="Contact Us"
      summary="Know where to find Campus Hustle and how to report an issue without sharing private information publicly."
      draft={false}
    >
      <LegalSection title="Platform details">
        <dl className="grid gap-4 rounded-xl border border-border bg-card p-5">
          <div>
            <dt className="font-semibold text-foreground">Platform</dt>
            <dd>Campus Hustle</dd>
          </div>
          <div>
            <dt className="font-semibold text-foreground">Location</dt>
            <dd>India</dd>
          </div>
          <div>
            <dt className="font-semibold text-foreground">Website</dt>
            <dd className="break-all">
              <a href="https://campushustlezz.lovable.app">https://campushustlezz.lovable.app</a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-foreground">Support email</dt>
            <dd>Not yet published.</dd>
          </div>
          <div>
            <dt className="font-semibold text-foreground">Legal and privacy inquiries</dt>
            <dd>An official contact channel has not yet been published.</dd>
          </div>
        </dl>
        <p>
          No business address, support inbox or legal email is listed until the operator supplies
          verified details. This page is not a message-submission form.
        </p>
      </LegalSection>
      <LegalSection title="Report a campus listing">
        <p>
          Signed-in students can open a task and choose <strong>Report this listing</strong> for
          misleading, inappropriate, prohibited or scam content. This is an existing moderation
          channel, not a general support or privacy-request inbox.
        </p>
        <p>
          <Link to="/">Open your campus feed</Link> to find the relevant task. Reports are reviewed
          by moderators, but no response time is guaranteed.
        </p>
      </LegalSection>
      <LegalSection title="Account help">
        <p>
          Use the existing <Link to="/forgot-password">password-reset page</Link> if you cannot sign
          in. Use your real official college email and check your inbox and spam folder. For profile
          pictures and preferences, visit your <Link to="/profile">profile</Link>.
        </p>
        <p>
          Account-deletion, privacy-request and appeal channels are still awaiting confirmation. Do
          not post credentials, identity documents or a privacy request in a public campus listing.
        </p>
      </LegalSection>
      <LegalSection title="Urgent safety concerns">
        <p>
          Campus Hustle is not an emergency service. If someone is in immediate danger, contact
          campus security or the appropriate local emergency service.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
