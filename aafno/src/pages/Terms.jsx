export default function Terms() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 text-sm leading-relaxed text-ink-700">
      <h1 className="text-2xl font-extrabold text-ink-900">Terms of Service</h1>
      <p className="mt-1 text-xs text-ink-400">Last updated: hackathon build</p>

      <div className="mt-6 flex flex-col gap-5">
        <section>
          <h2 className="text-base font-bold text-ink-900">Using Aafno</h2>
          <p className="mt-1">
            Aafno is a community lost-and-found tool. You agree to post accurate item
            descriptions and to only claim items that genuinely belong to you.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-ink-900">Verification is not a guarantee</h2>
          <p className="mt-1">
            The verification-detail matching process is a trust signal, not a legal proof of
            ownership. Aafno is not liable for disputes between finders and claimants.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-ink-900">Rewards</h2>
          <p className="mt-1">
            Reward vouchers are provided by partner businesses at their discretion and may
            change or expire without notice.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-ink-900">Account termination</h2>
          <p className="mt-1">
            We may suspend accounts used to post false listings or attempt fraudulent claims.
          </p>
        </section>
      </div>
    </div>
  );
}
