import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/LegalPage";
const title = "Community Guidelines — Campus Hustle";
const description =
  "Respectful, honest and responsible campus connections: student-friendly guidelines for tasks, chats and activities.";
export const Route = createFileRoute("/community-guidelines")({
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
  component: Guidelines,
});
function Guidelines() {
  return (
    <LegalPage
      title="Community Guidelines"
      summary="Be the kind of campus connection you’d want to meet. A few clear rules help everyone feel welcome."
    >
      <LegalSection title="1. Respect the person on the other side">
        <p>
          Be kind in posts, messages and in-person interactions. No harassment, bullying, threats,
          ragging, sexual harassment or repeated unwanted contact. Respect boundaries and a
          student’s decision to decline or withdraw.
        </p>
      </LegalSection>
      <LegalSection title="2. Make room for everyone">
        <p>
          No discrimination, hate speech or exclusion based on caste, religion, gender, sexual
          orientation, disability, ethnicity or other personal characteristics. Keep campus
          activities welcoming.
        </p>
      </LegalSection>
      <LegalSection title="3. Keep tasks genuine">
        <p>
          No fake tasks, scams, impersonation, misleading rewards or false completion claims. Be
          honest about what you need, what you can offer and when you are available. If plans
          change, tell the other student promptly.
        </p>
      </LegalSection>
      <LegalSection title="4. No spam or inappropriate content">
        <p>
          Do not flood feeds or chats with duplicate posts, unwanted promotions, suspicious links or
          misleading information. No sexually explicit content, exploitation or graphic violent
          content. Do not use the platform to solicit prohibited services.
        </p>
      </LegalSection>
      <LegalSection title="5. Keep it lawful and academically honest">
        <p>
          No illegal activities, dangerous requests, stolen goods, cheating, leaked exam papers or
          proxy attendance. Use study help to learn and collaborate, not to misrepresent another
          person’s work as your own. Follow campus rules.
        </p>
      </LegalSection>
      <LegalSection title="6. Protect personal information">
        <p>
          Do not publish someone’s phone number, location, photos, private messages or identifying
          documents without permission. Never request passwords, OTPs, card security codes or UPI
          PINs. Keep public task descriptions free of unnecessary personal details.
        </p>
      </LegalSection>
      <LegalSection title="7. Be fair about work and reputation">
        <p>
          Agree scope and any offline reward before starting. Only confirm completion when the
          agreed work is actually complete. Give honest, relevant ratings; do not threaten,
          manipulate or retaliate against another student over a review.
        </p>
      </LegalSection>
      <LegalSection title="8. Report suspicious behaviour">
        <p>
          Use <strong>Report this listing</strong> on the relevant task to explain suspected scams,
          prohibited activity, inappropriate content or misleading information. Reports go to
          moderators; the poster is not told who reported. Include relevant facts, not unnecessary
          sensitive data.
        </p>
        <p>
          Do not retaliate or organise public accusations. For immediate danger, contact campus
          security or local emergency services rather than waiting for moderation.
        </p>
      </LegalSection>
      <LegalSection title="9. Consequences and review">
        <p>
          Violations can result in restricted access while an account is reviewed, temporary
          suspension or permanent suspension. Serious misconduct can lead to immediate restrictions.
          Do not create another account to bypass action.
        </p>
        <p>
          The formal appeal contact has not yet been published. See{" "}
          <Link to="/contact">Contact Us</Link> for current contact information and the{" "}
          <Link to="/terms-of-service">Terms of Service</Link> for the draft framework.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
