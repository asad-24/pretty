import EnquiryForm from "./components/EnquiryForm";

export default function Home() {
  return (
    <div className="wrap">
      <div className="eyebrow">Premium domain</div>

      <h1 className="wordmark" aria-label="pretty.ae">
        <span className="pretty">pretty</span>
        <span className="dotae">.ae</span>
      </h1>

      <p className="tagline">
        A short, six&#8209;letter word, paired with the UAE&apos;s namespace.
        This domain is available to acquire.
      </p>

      <p className="tagline market-note">
        The UAE&apos;s beauty and personal care market is valued at roughly
        $3.5B and is forecast to keep growing past 2030 &mdash; a fitting home
        for the right brand.
      </p>

      <div className="rule" aria-hidden="true"></div>

      <div className="for-sale-block">
        <div className="for-sale-label">For sale &mdash; enquire</div>
        <p className="for-sale-text">
          Serious enquiries only. Tell us a little about your intended use and
          we&apos;ll respond directly.
        </p>

        <EnquiryForm />
      </div>

      <footer>pretty.ae</footer>
    </div>
  );
}
