export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 text-sm leading-relaxed text-ink-600">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Privacy Policy</h1>
      <p className="mt-2 text-xs text-ink-400">Effective September 6, 2026</p>

      <p className="mt-6">
        Aafno (“Aafno”, “we”, “us”, or “our”) helps people in Nepal report, find,
        verify, and return lost and found items. This policy explains what we
        collect, why we use it, and the choices available to you.
      </p>

      {[
        ["1. Information we collect", "When you create an account, we receive information such as your name, email address, phone number, and authentication provider details. When you post or claim an item, we store the item title, category, description, district, document information where applicable, verification question and answer, contact number, photo, claim details, confirmation status, and timestamps."],
        ["2. How we use information", "We use this information to authenticate users, publish listings, match lost and found items, verify claims, share contact details after verification, coordinate handoffs, calculate rewards, prevent abuse, and maintain and improve Aafno. Verification answers are used only to determine whether a claim matches the listing."],
        ["3. What other users can see", "Public browsing may show listing information such as the title, category, description, district, photo, and status. Verification answers and contact numbers are not intended to be public. Contact numbers are shown to the verified participants after a successful claim. Do not include passwords, financial information, or unnecessary sensitive personal information in a listing."],
        ["4. Storage and service providers", "Aafno uses Firebase Authentication, Cloud Firestore, and Firebase Storage to provide authentication, database, and image storage services. These providers process information on our behalf under their applicable terms and privacy practices. We do not sell your personal information."],
        ["5. Retention and deletion", "We retain account and listing information while it is needed to operate the service. Completed listings are removed from active browsing, and sensitive handoff information may be deleted under the app’s retention process, including the 24-hour cleanup described in the product. You may request deletion of your account or information by contacting the Aafno team."],
        ["6. Security", "We use Firebase authentication and access controls intended to protect account and listing information. No online service can guarantee absolute security. Keep your account credentials private and report suspected unauthorized access promptly."],
        ["7. Your choices", "You may review or correct information through your account where those controls are available, stop using the service, or request deletion. You may also decline to provide optional information, although some features may not work without required account, listing, contact, or verification information."],
        ["8. Children", "Aafno is not intended for children who cannot legally use online services without appropriate consent. Do not create an account or submit personal information if you are not permitted to do so."],
        ["9. Changes and contact", "We may update this policy when the service or legal requirements change. The effective date above will be updated when material changes are made. By continuing to use Aafno after an update, you acknowledge the revised policy. For privacy questions or deletion requests, contact the Aafno team through the project’s official support channel."],
      ].map(([heading, body]) => (
        <section key={heading} className="mt-6">
          <h2 className="text-base font-extrabold text-ink-900">{heading}</h2>
          <p className="mt-2">{body}</p>
        </section>
      ))}
    </div>
  );
}
