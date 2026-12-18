import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/LegalPage";
const title = "Privacy Policy — Campus Hustle";
const description =
  "How Campus Hustle handles college verification, profiles, task conversations, reporting, browser storage and visitor analytics.";
export const Route = createFileRoute("/privacy-policy")({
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
  component: PrivacyPolicy,
});
function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="A clear explanation of the information used to connect students, run campus features, and keep the community accountable."
    >
      <LegalSection title="1. Scope and responsibility">
        <p>
          This draft describes Campus Hustle at{" "}
          <a href="https://campushustlezz.lovable.app">campushustlezz.lovable.app</a>, a free
          community platform for college students in India. Campus Hustle is responsible for the
          information students submit to the app. The legal operator’s name and official privacy
          contact have not yet been published.
        </p>
      </LegalSection>
      <LegalSection title="2. Information you provide">
        <ul>
          <li>
            <strong>Registration:</strong> your name, college email address, password and
            email-verification status. Credentials are handled by the authentication service;
            passwords are not displayed to other students.
          </li>
          <li>
            <strong>Profile:</strong> your college association, optional profile photo, theme and
            notification preferences, ratings and task history.
          </li>
          <li>
            <strong>Campus activity:</strong> task and activity descriptions, categories, times,
            locations you choose to share, agreed rewards, requests, event participation and
            completion records.
          </li>
          <li>
            <strong>Conversations:</strong> messages sent through task and event chats, sender
            information and message timestamps.
          </li>
          <li>
            <strong>Trust and moderation:</strong> ratings, review comments, reports, reported
            content and account-review records.
          </li>
        </ul>
        <p>
          Do not post passwords, OTPs, financial credentials, identity documents, private contact
          details or other sensitive information in public listings. A profile photo is optional.
        </p>
      </LegalSection>
      <LegalSection title="3. Why we use it">
        <p>
          Information is used to verify college accounts, associate you with your campus, display
          relevant posts, coordinate requests and private conversations, record completion and
          reputation, deliver in-app notifications, manage restrictions and investigate reports.
          Authentication also supports confirmation and password-reset emails.
        </p>
        <p>
          Campus Hustle does not process student reward payments and has no subscription plans or
          advertisements.
        </p>
      </LegalSection>
      <LegalSection title="4. Who can access information">
        <p>
          Eligible students in your campus community can see permitted profile information, photos,
          posts and reputation. College verification is not a guarantee of anyone’s conduct. Account
          credentials are not part of the campus feed.
        </p>
        <p>
          Task and event chats are access-controlled for permitted participants. Request-based
          conversations require acceptance before messaging. These chats are not described as
          end-to-end encrypted. Withdrawing a request can remove your access while records remain
          for the other participant and moderation purposes.
        </p>
        <p>
          Reports are sent to authorised moderators rather than published to the reported student.
          Authorised administrators can access records permitted by their role. Infrastructure
          providers process app data to operate the service; information may also need to be
          preserved or disclosed where applicable law requires it.
        </p>
      </LegalSection>
      <LegalSection title="5. Storage and protection">
        <p>
          Lovable Cloud provides the app’s authentication, database and file storage. Access rules
          limit who can read or change records. Profile pictures are stored in a private bucket and
          downloaded through authenticated requests. Your browser can temporarily hold copies of
          permitted images and app content while a page is open.
        </p>
        <p>
          These controls reduce unauthorised access but do not guarantee absolute security. Do not
          share your login or another student’s private messages. This page makes no claim about a
          particular hosting country or certification.
        </p>
      </LegalSection>
      <LegalSection title="6. Browser storage and hosting cookie">
        <p>
          Your browser stores your sign-in session so you can stay logged in and your selected theme
          so it can be restored. Signing out clears the active sign-in session; clearing site
          storage also removes saved browser preferences. Your theme preference can be saved to your
          profile when you are signed in.
        </p>
        <p>
          Our hosting provider sets one strictly necessary cookie. It makes sure every page you load
          comes from the same version of the site. It holds no information about you and expires
          within 7 days.
        </p>
      </LegalSection>
      <LegalSection title="7. Visitor analytics">
        <p>
          Lovable’s visitor analytics uses no cookies, stores nothing on your device, does not keep
          IP addresses and does not identify visitors. Lovable collects this data for us.{" "}
          <a href="https://lovable.dev/privacy">Lovable’s privacy policy</a> explains how it handles
          it.
        </p>
        <p>
          It records pages visited, where visitors came from, their country, browser, operating
          system and device type, how long they stay, how fast pages load, errors, and clicks on
          buttons and links. Detailed data is kept for 90 days and daily summaries for a year. The
          editor preview is not included in published-site visitor counts.
        </p>
        <p>
          We record clicks and other actions for every visitor, unless your browser sends a Global
          Privacy Control signal.
        </p>
        <p>
          We count basic visit statistics for every visitor: pages visited, time on page, page speed
          and errors. This uses no cookies and doesn’t identify you.
        </p>
        <p>
          The app also forwards technical errors to Lovable’s error-reporting tools to help diagnose
          failures. This is separate from the profile, chat and task information that you submit to
          Campus Hustle.
        </p>
      </LegalSection>
      <LegalSection title="8. Fonts and other services">
        <p>
          This site loads Space Grotesk and DM Sans from Google Fonts. Your browser sends font
          requests to Google, including your IP address, requested font URL and request headers such
          as browser information and the referring page. The Google Fonts API does not set or log
          cookies. See{" "}
          <a href="https://developers.google.com/fonts/faq/privacy">
            Google Fonts’ privacy documentation
          </a>
          .
        </p>
        <p>
          There are no advertising pixels, additional analytics services or third-party embedded
          media configured in the reviewed application code.
        </p>
      </LegalSection>
      <LegalSection title="9. Retention and account deletion">
        <p>
          Task history, ratings, messages and moderation records can remain after an activity ends.
          Ended events are archived rather than automatically deleted. Removing your profile photo
          removes its profile association and requests removal of the previous stored image.
        </p>
        <p>
          The app does not currently provide a self-service account-deletion control. Exact
          retention periods for account data, messages, uploads, moderation records and backups, and
          a verified deletion-request process have not yet been published. We do not promise
          immediate or automatic deletion; some records may need to remain for other participants,
          disputes or legal obligations.
        </p>
      </LegalSection>
      <LegalSection title="10. Your choices and privacy requests">
        <p>
          You can choose whether to upload a profile picture, change or remove it, adjust
          notifications and switch themes using existing account controls. Share only information
          necessary for a campus task or activity.
        </p>
        <p>
          Depending on applicable law, you may be able to request access, correction or deletion of
          your information, withdraw consent where relevant, or raise a privacy grievance. An
          official channel, identity-verification process and response schedule still need to be
          confirmed. See <Link to="/contact">Contact Us</Link> for the current contact status. Do
          not submit private documents in public tasks or chats as a substitute for a privacy
          request.
        </p>
      </LegalSection>
      <LegalSection title="11. Updates">
        <p>
          This draft will need review when data practices, providers or features change. The
          approved policy should state an effective date and explain how material changes are
          communicated. The draft-prepared date is not an effective date.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
