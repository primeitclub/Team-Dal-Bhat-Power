export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 text-sm leading-relaxed text-ink-600">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Terms of Service</h1>
      <p className="mt-2 text-xs text-ink-400">Effective September 6, 2026</p>

      <p className="mt-6">
        These Terms of Service (“Terms”) govern your use of Aafno, a community
        lost-and-found service for Nepal. By creating an account or using Aafno,
        you agree to these Terms and our Privacy Policy.
      </p>

      {[
        ["1. Eligibility and accounts", "You must be legally permitted to use online services and provide accurate account information. You are responsible for activity under your account, keeping authentication details secure, and notifying us if you suspect unauthorized use. One person must not create accounts to manipulate claims, rewards, or rankings."],
        ["2. Honest listings and claims", "Post only genuine lost or found items and provide clear, accurate information. You must own, possess, or have a legitimate connection to an item you post or claim. Never submit a fraudulent claim, guess or disclose another person’s private verification answer, or use a document ID that is not relevant to the listing."],
        ["3. Verification and handoff", "Aafno provides a verification and coordination process; it does not independently verify ownership, identity, or the physical condition of an item. Participants are responsible for checking information, communicating lawfully, meeting in a safe public place, and deciding whether a handoff is appropriate. Do not meet alone in an unsafe location or share unnecessary personal information."],
        ["4. Prohibited use", "You may not use Aafno to harass, threaten, impersonate, defraud, spam, discriminate, distribute unlawful content, expose private information, interfere with the service, bypass access controls, upload malicious files, or post items that are illegal or unsafe to possess."],
        ["5. Photos and content", "You retain responsibility for content you submit and confirm that you have the rights and permissions needed to submit it. You grant Aafno a limited license to host, display, and process that content solely to operate and improve the service. Do not upload passwords, payment card details, or unrelated sensitive documents."],
        ["6. Rewards and vouchers", "Points, rewards, rankings, and partner vouchers are promotional features and have no cash value unless expressly stated. Points are awarded according to the active product rules after a successful verified handoff, may not be transferred or sold, and may be corrected if activity is fraudulent or technically duplicated. Voucher availability, terms, expiry, and redemption are controlled by the applicable partner."],
        ["7. Moderation and suspension", "We may remove content, restrict features, suspend accounts, or preserve information when reasonably necessary to protect users, investigate abuse, comply with law, or maintain the service. We may also correct duplicate or inaccurate reward activity."],
        ["8. Availability and liability", "Aafno is provided on an “as available” basis. We do not guarantee that an item will be found, that a claimant is the owner, that a handoff will occur, or that the service will always be uninterrupted or error-free. To the extent permitted by applicable law, Aafno is not responsible for loss, injury, damage, dispute, fraud, or harm arising from listings, claims, communications, meetings, handoffs, or reliance on user-submitted information."],
        ["9. Third-party services", "Aafno relies on services such as Firebase Authentication, Cloud Firestore, Firebase Storage, and partner voucher services. Their own terms and policies may apply. Aafno is not responsible for the independent acts or failures of third parties."],
        ["10. Changes and termination", "We may modify these Terms as the service changes. The effective date above will identify the current version. We may discontinue Aafno or terminate access where permitted by law. Provisions concerning content, prohibited use, disclaimers, liability, and disputes continue as appropriate after termination."],
        ["11. Contact", "Questions about these Terms should be sent through the Aafno project’s official support channel. If any provision is found unenforceable, the remaining provisions will continue to apply to the extent permitted by law."],
      ].map(([heading, body]) => (
        <section key={heading} className="mt-6">
          <h2 className="text-base font-extrabold text-ink-900">{heading}</h2>
          <p className="mt-2">{body}</p>
        </section>
      ))}
    </div>
  );
}
