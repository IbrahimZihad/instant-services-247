import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/content";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";
import { SITE, displayAddress } from "@/config/site";

const TITLE = "Privacy Policy | Instant Services 247";
const DESCRIPTION =
  "How Instant Services 247 collects, uses and protects your personal data under UK GDPR and the Data Protection Act 2018. Read our full privacy policy.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/privacy-policy",
});

const LAST_UPDATED = "6 December 2026";

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <section className="bg-hero border-b border-brand-900/10">
        <div className="container-shell py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-muted">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-700">Privacy Policy</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <span className="eyebrow">Your data, your rights</span>
            <h1 className="display-1 mt-4">Privacy Policy</h1>
            <p className="lede mt-4">
              This notice explains how Instant Services 247 LTD collects and uses
              personal information when you contact us, request an electrician,
              submit a review or browse this website. It is written to meet the UK
              GDPR and the Data Protection Act 2018.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell max-w-4xl">
          <div className="legal-prose">
            <h2>1. Who is the data controller?</h2>
            <p>
              The data controller for this website and the customer information
              described here is <strong>{settings.legalName}</strong>, trading as{" "}
              <strong>{settings.brandName}</strong>.
            </p>
            <address className="not-italic">
              <strong>Postal address:</strong> {displayAddress(settings)}
              <br />
              <strong>Email:</strong>{" "}
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
              <br />
              <strong>Phone:</strong>{" "}
              <a href={`tel:${settings.phonePrimary.replace(/[^\d+]/g, "")}`}>
                {settings.phonePrimary}
              </a>
            </address>
            <p>
              We are responsible for deciding why and how your personal data is
              used. If you have any questions about this notice or your rights,
              please contact us using the details above and mark your message
              “Data Protection”.
            </p>

            <h2>2. Scope of this notice</h2>
            <p>
              This notice covers personal data processed through{" "}
              <strong>instantservices247.co.uk</strong>, including inquiry and
              review forms, phone and WhatsApp enquiries, and the private
              operations portal used by our staff. It does not cover third-party
              websites that we link to, such as Google Maps or WhatsApp, which have
              their own privacy notices.
            </p>

            <h2>3. Personal data we collect</h2>
            <h3>3.1 Inquiry and call-back requests</h3>
            <p>When you submit our contact or quote form, we collect:</p>
            <ul>
              <li>your name;</li>
              <li>your phone number;</li>
              <li>your email address, if you choose to provide it;</li>
              <li>your postcode or area in London;</li>
              <li>the service you are interested in;</li>
              <li>the message or fault description you write;</li>
              <li>
                the date and time you accepted this privacy notice, plus a
                security timestamp used to block automated spam.
              </li>
            </ul>
            <p>
              If you contact us by phone or WhatsApp, we may also keep a record of
              the conversation and the details you give us so that we can arrange
              attendance, prepare a quote and follow up on the work.
            </p>

            <h3>3.2 Reviews</h3>
            <p>
              When you submit a review, we collect the display name you enter, your
              rating, your review text and the date of submission. Before
              publication, we reduce the display name to a first name and surname
              initial (for example, “Sarah M.”). We do not publish phone numbers,
              email addresses, full surnames or addresses. Reviews are moderated
              and may be edited for length or removed if they contain personal data
              about other people, abusive content or spam.
            </p>

            <h3>3.3 Technical and security data</h3>
            <p>
              We do not run advertising or analytics tracking on this website. To
              protect the site and our forms, we process a small amount of
              technical data:
            </p>
            <ul>
              <li>
                a short-lived, keyed hash of your IP address, held in server memory
                for rate limiting and abuse prevention (we do not store the raw IP
                address);
              </li>
              <li>
                strictly necessary security cookies, including a signed session
                cookie for authorised staff and a CSRF token for form security;
              </li>
              <li>
                anti-spam form timing data and, if enabled, a Cloudflare Turnstile
                verification token.
              </li>
            </ul>
            <p>
              We do not log raw IP addresses or full user-agent strings in
              application logs.
            </p>

            <h2>4. How we use your information and our lawful bases</h2>
            <p>
              Under the UK GDPR, we must have a lawful basis for each use of your
              personal data. The table below explains the main purposes and bases.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Purpose</th>
                  <th>Lawful basis</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    Responding to an inquiry, arranging a call-back, attending an
                    emergency and preparing a quote.
                  </td>
                  <td>
                    Steps taken at your request before entering a contract (Article
                    6(1)(b)); for urgent safety situations, our legitimate interests
                    in protecting people and property (Article 6(1)(f)).
                  </td>
                </tr>
                <tr>
                  <td>
                    Delivering electrical work, issuing certificates and managing
                    payments and guarantees.
                  </td>
                  <td>
                    Performance of a contract (Article 6(1)(b)) and compliance with
                    legal obligations (Article 6(1)(c)).
                  </td>
                </tr>
                <tr>
                  <td>
                    Publishing an approved customer review with a shortened display
                    name.
                  </td>
                  <td>
                    Your explicit consent (Article 6(1)(a)), given through the review
                    form checkbox. You can withdraw it at any time.
                  </td>
                </tr>
                <tr>
                  <td>
                    Keeping the website and forms secure, preventing spam and
                    detecting abuse.
                  </td>
                  <td>
                    Our legitimate interests in operating a secure service (Article
                    6(1)(f)).
                  </td>
                </tr>
                <tr>
                  <td>
                    Keeping accounting, tax and electrical safety records.
                  </td>
                  <td>
                    Compliance with legal obligations (Article 6(1)(c)).
                  </td>
                </tr>
                <tr>
                  <td>Sending marketing about our services.</td>
                  <td>
                    We do not currently send marketing. If we ever do, we will rely
                    on your consent or the soft opt-in rules in the Privacy and
                    Electronic Communications Regulations (PECR), and you can opt
                    out at any time.
                  </td>
                </tr>
              </tbody>
            </table>

            <h2>5. If you do not provide your details</h2>
            <p>
              Where we need your details to respond to your request or provide a
              service, not providing them may mean we cannot call you back,
              attend the job or issue the relevant certificate. You are never
              required to provide optional information such as an email address.
            </p>

            <h2>6. Cookies and similar technologies</h2>
            <p>
              This website only uses cookies that are strictly necessary for
              security and core functionality. We do not use advertising,
              profiling or analytics cookies. The security cookies we set are:
            </p>
            <ul>
              <li>
                <strong>is247_csrf</strong> — an HttpOnly, SameSite=Strict token
                used to prevent cross-site request forgery on our forms and staff
                portal;
              </li>
              <li>
                <strong>is247_session</strong> — an HttpOnly, SameSite=Strict signed
                session cookie used only by authorised staff after sign-in.
              </li>
            </ul>
            <p>
              Because these cookies are essential to security, they do not require
              consent, but we tell you about them here for transparency. If
              Cloudflare Turnstile is enabled, your browser loads a challenge from
              Cloudflare to help distinguish humans from bots; Cloudflare may
              process limited technical data under its own privacy terms. If you
              click a WhatsApp or Google link, you leave our site and those
              providers’ terms apply.
            </p>

            <h2>7. Who we share data with</h2>
            <p>
              We do not sell your personal data. We share it only where necessary
              and with appropriate safeguards:
            </p>
            <ul>
              <li>
                <strong>Our hosting and database providers</strong> — to run the
                website and store inquiry records securely;
              </li>
              <li>
                <strong>Our email provider</strong> — to receive and respond to
                inquiries;
              </li>
              <li>
                <strong>Cloudflare</strong> — only if Turnstile bot protection is
                enabled;
              </li>
              <li>
                <strong>WhatsApp / Meta</strong> — if you choose to contact us via
                WhatsApp;
              </li>
              <li>
                <strong>Professional advisers</strong> — accountants, insurers or
                legal advisers where necessary, under confidentiality obligations;
              </li>
              <li>
                <strong>Regulators, courts and authorities</strong> — where the law
                requires it, or to establish or defend legal claims.
              </li>
            </ul>
            <p>
              Where a supplier acts as our processor, we use a written contract
              that requires appropriate security and confidentiality. We keep
              sharing to the minimum needed for the purpose.
            </p>

            <h2>8. International transfers</h2>
            <p>
              We are based in the UK and aim to store customer data in the UK or
              the European Economic Area. Some technology providers may process
              limited data outside the UK. Where that happens, we rely on an
              adequacy regulation, the UK International Data Transfer Agreement
              (IDTA) or the UK Addendum to the EU Standard Contractual Clauses, and
              we apply appropriate technical and organisational safeguards. You can
              ask us for more information about the safeguards used for a specific
              transfer.
            </p>

            <h2>9. How long we keep your data</h2>
            <table>
              <thead>
                <tr>
                  <th>Record</th>
                  <th>Retention period</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Inquiries that do not become a job</td>
                  <td>
                    Up to 12 months after the last contact, then deleted or
                    anonymised.
                  </td>
                </tr>
                <tr>
                  <td>Customer and job records, quotes and certificates</td>
                  <td>
                    Up to 6 years after the work, to meet tax, warranty, insurance
                    and electrical safety obligations.
                  </td>
                </tr>
                <tr>
                  <td>Published reviews</td>
                  <td>
                    While the review remains published. If you withdraw consent or
                    ask us to delete it, we remove it within one month unless we
                    have a legal reason to keep it.
                  </td>
                </tr>
                <tr>
                  <td>Staff session and CSRF tokens</td>
                  <td>
                    Session cookie: up to 8 hours. CSRF cookie: up to 8 hours.
                  </td>
                </tr>
                <tr>
                  <td>Rate-limiting hashes</td>
                  <td>
                    Held in server memory only for the active rate-limit window
                    (up to one hour) and never written to the customer database.
                  </td>
                </tr>
                <tr>
                  <td>Failed staff sign-in counters</td>
                  <td>
                    Reset on successful sign-in or cleared when the account lockout
                    expires (15 minutes), with account records reviewed regularly.
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              When a retention period ends, we securely delete or anonymise the
              data. Anonymised records may be kept for statistics because they no
              longer identify you.
            </p>

            <h2>10. Your rights</h2>
            <p>Under the UK GDPR and the Data Protection Act 2018, you have the right to:</p>
            <ul>
              <li>
                <strong>Access</strong> the personal data we hold about you and
                receive a copy;
              </li>
              <li>
                <strong>Rectification</strong> of inaccurate or incomplete data;
              </li>
              <li>
                <strong>Erasure</strong> of your data where there is no lawful
                reason for us to keep it;
              </li>
              <li>
                <strong>Restriction</strong> of processing while a concern is
                investigated;
              </li>
              <li>
                <strong>Objection</strong> to processing based on legitimate
                interests;
              </li>
              <li>
                <strong>Portability</strong> of data you provided, where processing
                is based on consent or contract and is automated;
              </li>
              <li>
                <strong>Withdraw consent</strong> at any time where we rely on
                consent, without affecting processing already carried out;
              </li>
              <li>
                <strong>Not be subject to solely automated decisions</strong> with a
                legal or similarly significant effect. We do not make such
                decisions.
              </li>
            </ul>
            <p>
              To exercise a right, email{" "}
              <a href={`mailto:${settings.email}`}>{settings.email}</a> with enough
              information to identify you. We will respond within one month. If a
              request is complex, we may extend this by up to two further months and
              will tell you why. We may ask for proof of identity to protect your
              data. Exercising your rights is free.
            </p>

            <h2>11. How we keep your data secure</h2>
            <p>
              We use appropriate technical and organisational measures, including:
            </p>
            <ul>
              <li>
                staff passwords stored with scrypt hashing and a unique salt per
                user — never in plain text;
              </li>
              <li>
                signed, HttpOnly, Secure, SameSite=Strict session cookies with
                short expiry;
              </li>
              <li>
                CSRF and origin checks on state-changing requests, plus per-IP and
                per-account rate limiting and account lockout;
              </li>
              <li>
                parameterised database queries through Prisma, strict server-side
                validation with Zod, and output escaping to reduce injection and
                cross-site scripting risk;
              </li>
              <li>
                a strict Content Security Policy, HTTPS, security headers and
                least-privilege access to the operations portal;
              </li>
              <li>
                no unnecessary logging of IP addresses or user-agent strings, and
                no customer data in application error logs.
              </li>
            </ul>
            <p>
              No system is completely secure. If a personal data breach occurs that
              is likely to result in a risk to your rights and freedoms, we will
              notify the ICO without undue delay and, where required, inform you.
            </p>

            <h2>12. Children</h2>
            <p>
              Our services are aimed at adults and businesses. We do not knowingly
              collect personal data from children. If you believe a child has sent
              us information, please contact us and we will delete it.
            </p>

            <h2>13. Complaints to the Information Commissioner&apos;s Office</h2>
            <p>
              We would like the chance to resolve any concern first, so please
              contact us. You also have the right to complain to the UK data
              protection regulator:
            </p>
            <address className="not-italic">
              <strong>Information Commissioner&apos;s Office (ICO)</strong>
              <br />
              Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF
              <br />
              Website:{" "}
              <a
                href="https://ico.org.uk/"
                target="_blank"
                rel="noopener noreferrer"
              >
                ico.org.uk
              </a>
              <br />
              Helpline: 0303 123 1113
            </address>

            <h2>14. Changes to this notice</h2>
            <p>
              We may update this notice to reflect changes in our services, the law
              or our suppliers. The latest version will always be published on this
              page with a revised “last updated” date. Where changes are material,
              we will take reasonable steps to bring them to your attention.
            </p>

            <h2>15. Contact us</h2>
            <p>
              For any privacy question, request or complaint, contact{" "}
              <strong>{settings.legalName}</strong> at{" "}
              <a href={`mailto:${settings.email}`}>{settings.email}</a> or write to{" "}
              {displayAddress(settings)}. You can also call{" "}
              <a href={`tel:${SITE.phonePrimaryE164}`}>{settings.phonePrimary}</a>.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-brand-900/10 bg-white p-6 shadow-card">
            <h2 className="text-lg font-extrabold">Quick links</h2>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <Link href="/contact-us" className="btn-outline">
                Contact us
              </Link>
              <Link href="/reviews" className="btn-outline">
                Customer reviews
              </Link>
              <Link href="/services" className="btn-outline">
                Our services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
