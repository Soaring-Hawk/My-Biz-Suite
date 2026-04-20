import { useEffect } from "react";

export default function CookiePolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0a1e] text-white">
      {/* Hero */}
      <section className="relative py-20 px-4 border-b border-white/10 bg-gradient-to-b from-[#1a0f3a] to-[#0f0a1e]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-400 mb-4">
            Legal
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Cookie Policy
          </h1>
          <p className="text-white/60 text-sm">
            Last updated: April 19, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-12 text-white/80 leading-relaxed">

          {/* 1. Introduction */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
            <p>
              My Biz Suite ("we," "us," or "our") operates the website located at{" "}
              <a
                href="https://mybizsuite.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:underline"
              >
                mybizsuite.com
              </a>{" "}
              (the "Site"). This Cookie Policy explains what cookies are, how we use them on our Site,
              the types of cookies we deploy, and how you can control or disable them.
            </p>
            <p className="mt-4">
              By continuing to browse or use our Site, you acknowledge that you have read and
              understood this Cookie Policy. If you do not agree to our use of cookies, you should
              adjust your browser settings accordingly or refrain from using our Site.
            </p>
          </div>

          {/* 2. What Are Cookies */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">2. What Are Cookies?</h2>
            <p>
              Cookies are small text files that are placed on your device (computer, tablet, or
              mobile phone) when you visit a website. They are widely used to make websites work
              more efficiently, to remember your preferences, and to provide information to the
              owners of the site. Cookies do not contain any information that personally identifies
              you, but personal information that we store about you may be linked to the information
              stored in and obtained from cookies.
            </p>
            <p className="mt-4">
              Cookies set by the website owner (in this case, My Biz Suite) are called "first-party
              cookies." Cookies set by parties other than the website owner are called "third-party
              cookies." Third-party cookies enable third-party features or functionality to be
              provided on or through the website (e.g., advertising, interactive content, and
              analytics).
            </p>
          </div>

          {/* 3. Types of Cookies We Use */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">3. Types of Cookies We Use</h2>

            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-orange-400 mb-2">
                  Strictly Necessary Cookies
                </h3>
                <p>
                  These cookies are essential for the operation of our Site. They enable core
                  functionality such as security, network management, and account access. You may
                  disable these cookies by changing your browser settings, but this may affect how
                  the website functions. Examples include session authentication tokens and CSRF
                  protection cookies used to keep your login session secure.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-orange-400 mb-2">
                  Performance &amp; Analytics Cookies
                </h3>
                <p>
                  These cookies collect information about how visitors use our Site — for example,
                  which pages are visited most often and whether visitors receive error messages from
                  web pages. The information collected by these cookies is aggregated and therefore
                  anonymous. We use this data solely to improve how our Site works.
                </p>
                <p className="mt-3">
                  We may use analytics services to help us understand Site usage. These services may
                  set their own cookies on your device. All data collected is used in aggregate form
                  and does not identify individual users.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-orange-400 mb-2">
                  Functionality Cookies
                </h3>
                <p>
                  These cookies allow our Site to remember choices you make (such as your language
                  preference or region) and provide enhanced, more personalized features. They may
                  also be used to provide services you have asked for, such as watching a video or
                  commenting on a blog post. The information these cookies collect may be
                  anonymized, and they cannot track your browsing activity on other websites.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-orange-400 mb-2">
                  Third-Party &amp; Platform Cookies
                </h3>
                <p>
                  Our Site integrates with third-party platforms and services that may set their own
                  cookies on your device. These include:
                </p>
                <ul className="mt-3 space-y-2 list-disc list-inside text-white/70">
                  <li>
                    <span className="text-white font-medium">GoHighLevel (GHL)</span> — Our
                    underlying CRM and marketing automation platform. GHL may set cookies related to
                    chat widgets, booking calendars, form submissions, and funnel tracking embedded
                    on this Site. Please refer to{" "}
                    <a
                      href="https://www.gohighlevel.com/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-400 hover:underline"
                    >
                      GoHighLevel's Privacy Policy
                    </a>{" "}
                    for details on their data practices.
                  </li>
                  <li>
                    <span className="text-white font-medium">Embedded Videos</span> — If we embed
                    video content (e.g., from YouTube or Vimeo), those platforms may set cookies on
                    your device when you interact with the video player. We recommend reviewing
                    their respective cookie policies.
                  </li>
                  <li>
                    <span className="text-white font-medium">Booking &amp; Scheduling Tools</span>{" "}
                    — Our appointment booking widget may set cookies to maintain session state
                    during the booking process.
                  </li>
                  <li>
                    <span className="text-white font-medium">Payment Processors</span> — If you
                    proceed to a checkout or payment page, the payment processor may set cookies
                    required for transaction security and fraud prevention.
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-orange-400 mb-2">
                  Marketing &amp; Tracking Cookies
                </h3>
                <p>
                  These cookies track your browsing habits to enable us to show advertising that is
                  more likely to be of interest to you. They are also used to limit the number of
                  times you see an advertisement and to help measure the effectiveness of advertising
                  campaigns. They are usually placed by advertising networks with the website
                  operator's permission. They remember that you have visited a website and this
                  information is shared with other organizations, such as advertisers.
                </p>
              </div>
            </div>
          </div>

          {/* 4. Cookie Duration */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">4. Cookie Duration</h2>
            <p>
              Cookies can remain on your device for different periods of time:
            </p>
            <ul className="mt-4 space-y-3 list-disc list-inside">
              <li>
                <span className="text-white font-medium">Session Cookies</span> — These are
                temporary cookies that expire when you close your browser. They are used to carry
                information across pages of our Site and avoid you having to re-enter information.
              </li>
              <li>
                <span className="text-white font-medium">Persistent Cookies</span> — These remain
                on your device after you close your browser (unless you delete them). They are used
                to remember your preferences and settings for future visits and to improve your
                overall experience.
              </li>
            </ul>
          </div>

          {/* 5. How to Manage Cookies */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">5. How to Manage &amp; Control Cookies</h2>
            <p>
              You have the right to decide whether to accept or reject cookies. You can exercise
              your cookie preferences by adjusting the settings in your web browser. Most browsers
              allow you to:
            </p>
            <ul className="mt-4 space-y-2 list-disc list-inside">
              <li>View what cookies are stored on your device and delete them individually.</li>
              <li>Block third-party cookies.</li>
              <li>Block cookies from particular websites.</li>
              <li>Block all cookies from being set.</li>
              <li>Delete all cookies when you close your browser.</li>
            </ul>
            <p className="mt-4">
              Please be aware that if you choose to block or delete cookies, some features of our
              Site may not function correctly. For example, you may not be able to stay logged in,
              complete a booking, or use certain interactive tools.
            </p>
            <p className="mt-4">
              For guidance on how to manage cookies in your specific browser, please visit the
              browser's official support documentation:
            </p>
            <ul className="mt-4 space-y-2 list-disc list-inside">
              <li>
                <a
                  href="https://support.google.com/chrome/answer/95647"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:underline"
                >
                  Google Chrome
                </a>
              </li>
              <li>
                <a
                  href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:underline"
                >
                  Mozilla Firefox
                </a>
              </li>
              <li>
                <a
                  href="https://support.apple.com/en-us/105082"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:underline"
                >
                  Apple Safari
                </a>
              </li>
              <li>
                <a
                  href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:underline"
                >
                  Microsoft Edge
                </a>
              </li>
            </ul>
          </div>

          {/* 6. Do Not Track */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">6. Do Not Track Signals</h2>
            <p>
              Some browsers include a "Do Not Track" (DNT) feature that signals to websites that
              you do not want to have your online activity tracked. Our Site does not currently
              respond to DNT signals, as there is no industry-wide standard for how such signals
              should be interpreted. We will continue to monitor developments in this area and
              update our practices as standards emerge.
            </p>
          </div>

          {/* 7. Your Privacy Rights */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">7. Your Privacy Rights</h2>
            <p>
              Depending on your location, you may have certain rights regarding the personal data
              collected through cookies, including the right to access, correct, or delete that
              data. For full details on how we handle your personal information and your rights
              under applicable privacy laws (including CCPA and GDPR), please review our{" "}
              <a href="/privacy-policy" className="text-orange-400 hover:underline">
                Privacy Policy
              </a>
              .
            </p>
          </div>

          {/* 8. Changes to This Policy */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">8. Changes to This Cookie Policy</h2>
            <p>
              We may update this Cookie Policy from time to time to reflect changes in technology,
              regulation, or our business practices. Any changes will be posted on this page with
              an updated "Last updated" date at the top. We encourage you to review this page
              periodically to stay informed about our use of cookies.
            </p>
          </div>

          {/* 9. Contact */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">9. Contact Us</h2>
            <p>
              If you have any questions about our use of cookies or this Cookie Policy, please
              contact us at:
            </p>
            <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-6 space-y-1">
              <p className="font-semibold text-white">My Biz Suite</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:support@mybizsuite.com"
                  className="text-orange-400 hover:underline"
                >
                  support@mybizsuite.com
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href="https://mybizsuite.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:underline"
                >
                  mybizsuite.com
                </a>
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
