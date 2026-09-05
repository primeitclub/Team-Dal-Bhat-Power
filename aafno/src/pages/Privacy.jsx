export default function Privacy() {
  return 
    <div className="mx-auto max-w-2xl px-4 py-10 text-sm leading-relaxed text-ink-700">
      <h1 className="text-2xl font-extrabold text-ink-900">Privacy Policy</h1>
      <p className="mt-1 text-xs text-ink-400">Last updated: hackathon build</p>

      <div className="mt-6 flex flex-col gap-5">
        <section>
          <h2 className="text-base font-bold text-ink-900">What we collect</h2>
          <p className="mt-1">
            Your name, email, and phone number to identify you during a verified handoff, plus
            the details you submit about a lost or found item — including a private
            verification detail only you and the counterparty ever see.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-ink-900">Who sees what</h2>
          <p className="mt-1">
            Item listings are public. Your contact info and verification details stay hidden
            until a claim is verified by the original poster — at that point, and only then,
            contact details are shared between the two parties.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-ink-900">Automatic deletion</h2>
          <p className="mt-1">
            Once an item is marked completed, all associated data — the listing, claims, and
            verification details — is permanently deleted after 24 hours.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-ink-900">Contact</h2>
          <p className="mt-1">Questions about your data? Reach the Dal Bhat Power team via the app.</p>
        </section>
      </div>
    <div className="mx-auto max-w-3xl px-4 py-8 text-gray-700">
      <h1 className="mb-4 text-2xl font-bold text-gray-900">Privacy Policy</h1>
      <p className="mb-3">
        Aafno helps people reconnect lost and found items. We only store the
        information needed to support item listings, identity verification, and
        safe handoff.
      </p>
      <p className="mb-3">
        We do not sell personal data. Contact details are only used for the
        service and are removed when the item is no longer active.
      </p>
      <p>
        By using the app, you agree that item details and verification notes may
        be visible only to the people required to complete a valid handoff.
      </p>
    </div>
  );
}
