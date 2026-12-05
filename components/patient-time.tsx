export function PatientTime({ tone = "light" }: { tone?: "light" | "sand" }) {
  return (
    <section id="patient-time" className={`patient-time ${tone}`} data-hdr="l">
      <div className="wrap">
        <div className="pt-card">
          <div className="pt-clock" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="44" />
              <path d="M60 34v27l19 12" />
              <path d="M60 7v10M60 103v10M7 60h10M103 60h10" />
              <path className="r" d="M35 91c-8-8-13-18-13-30M85 91c8-8 13-18 13-30" />
            </svg>
          </div>
          <div className="pt-message">
            <span className="lab">What matters here</span>
            <h2>We value our patients&apos; time the most.</h2>
          </div>
          <div className="pt-practical">
            <p>
              That respect shows up in practical ways: OPD appointments are planned to
              run on time, booking is clear on WhatsApp, tests and pharmacy are on site,
              and you leave with clear next steps.
            </p>
            <ul>
              <li>Call or WhatsApp before you come, so your OPD time is planned.</li>
              <li>Tests and pharmacy are on site, all under one roof.</li>
              <li>You leave with clear next steps, not guesswork.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
