"use client";

import { useState, type ReactNode } from "react";
import { CLINIC_SERVICES } from "@/lib/clinic-services";

const ICONS: Record<string, ReactNode> = {
  consultation: (
    <>
      <circle cx="15" cy="9" r="4" />
      <path d="M7 23c0-5 4-8 8-8 2.5 0 4.7 1 6.3 2.8" />
      <path d="M22 5v7M25 8.5h-6" />
    </>
  ),
  "lab-tests": (
    <>
      <path d="M12 3h6M14 3v7l-6.5 11A3 3 0 0 0 10 25h10a3 3 0 0 0 2.5-4.5L16 10V3" />
      <path d="M10 18h10" />
      <path d="M13 21h.1M17 22h.1" />
    </>
  ),
  ecg: (
    <>
      <path d="M15 25S6 19 6 12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 2.5-1.2 4.8-3 7" />
      <path d="M3 15h5l2-4 3 8 2.5-6 2 2h6.5" />
    </>
  ),
  echo: (
    <>
      <path d="M5 19c0-7 4-12 10-12s10 5 10 12" />
      <path d="M15 7v12" />
      <path d="M8 19c0-5 3-8 7-8s7 3 7 8" />
      <path d="M10 24h10" />
    </>
  ),
  tmt: (
    <>
      <circle cx="15" cy="6" r="2.5" />
      <path d="M13 10l4 3 3 6M17 13l-4 5-3 7M14 12l-5 3M8 24h17" />
      <path d="M21 25l4-3" />
    </>
  ),
  radiology: (
    <>
      <rect x="6" y="5" width="18" height="20" rx="2" />
      <circle cx="15" cy="13" r="4" />
      <path d="M15 8v10M10 13h10M11 21h8" />
    </>
  ),
  pharmacy: (
    <>
      <path d="M7 8h16l-2 15H9L7 8Z" />
      <path d="M10 8a5 5 0 0 1 10 0" />
      <path d="M15 12v7M11.5 15.5h7" />
    </>
  ),
};

function ServiceIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true">
      {ICONS[id]}
    </svg>
  );
}

export function ClinicServices() {
  const [active, setActive] = useState(CLINIC_SERVICES[0].id);
  const current = CLINIC_SERVICES.find((service) => service.id === active) ?? CLINIC_SERVICES[0];

  const move = (key: string) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(key)) return;
    const index = CLINIC_SERVICES.findIndex((service) => service.id === active);
    let next = index;
    if (key === "ArrowDown" || key === "ArrowRight") next = (index + 1) % CLINIC_SERVICES.length;
    if (key === "ArrowUp" || key === "ArrowLeft") next = (index - 1 + CLINIC_SERVICES.length) % CLINIC_SERVICES.length;
    if (key === "Home") next = 0;
    if (key === "End") next = CLINIC_SERVICES.length - 1;
    const id = CLINIC_SERVICES[next].id;
    setActive(id);
    requestAnimationFrame(() => document.getElementById(`service-tab-${id}`)?.focus());
  };

  return (
    <section id="services" className="sec clinic-services" data-hdr="l">
      <div className="wrap">
        <div className="shead">
          <div>
            <span className="lab">Services at the clinic</span>
            <h2 style={{ marginTop: "18px" }}>
              <span className="ln">
                <span>Consultation, tests</span>
              </span>
              <span className="ln">
                <span>
                  and medicines, <em>together.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="sub" data-rv={true}>
            Consultation, tests and pharmacy are all under one roof, so you do not have
            to go elsewhere for tests.
          </p>
        </div>

        <div className="cs-layout">
          <div className="cs-list" role="tablist" aria-label="Services at the clinic">
            {CLINIC_SERVICES.map((service) => {
              const selected = service.id === active;
              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="service-panel"
                  className={selected ? "on" : undefined}
                  onClick={() => setActive(service.id)}
                  onFocus={() => setActive(service.id)}
                  onKeyDown={(event) => {
                    if (["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) {
                      event.preventDefault();
                      move(event.key);
                    }
                  }}
                >
                  <span className="cs-ic">
                    <ServiceIcon id={service.id} />
                  </span>
                  <span className="cs-copy">
                    <b>{service.name}</b>
                    <small>{service.short}</small>
                  </span>
                  <span className="cs-arrow" aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>

          <article
            id="service-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${current.id}`}
            className="cs-panel"
            key={current.id}
          >
            <div className="cs-orbit" aria-hidden="true">
              <i></i>
              <i></i>
            </div>
            <span className="cs-bigicon">
              <ServiceIcon id={current.id} />
            </span>
            <span className="lab">At the clinic</span>
            <h3>{current.name}</h3>
            <p>{current.detail}</p>
            <div className="cs-tags" aria-label="Practical details">
              <span>Under one roof</span>
              <span>Reviewed with your consultation</span>
            </div>
          </article>
        </div>

        <div className="cs-roof">
          <svg viewBox="0 0 72 42" aria-hidden="true">
            <path d="M6 21 36 5l30 16" />
            <path d="M13 21v14h46V21" />
            <path d="M29 35V25h14v10" />
          </svg>
          <p>
            <b>Everything under one roof.</b> Consultation, lab and blood tests, ECG,
            echo, TMT, radiology and pharmacy are all available at Anand Heart Center, so
            you do not have to go elsewhere for tests.
          </p>
        </div>
      </div>
    </section>
  );
}
