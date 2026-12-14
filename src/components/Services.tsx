import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import { WHATSAPP_URL, services as s } from "../data/services";
import { useLang } from "../i18n";

type Props = {
  open: boolean;
  onClose: () => void;
};

/** Duração da saída (igual a .services--leaving no CSS): só desmonta depois dela. */
const LEAVE_MS = 550;

/**
 * Rota Serviços (#servicos): camada de leitura sobre o sistema. Ao abrir, a câmera recua
 * (ver CameraRig) e a cena desfoca; o conteúdo sobe em cascata. Ao fechar, o inverso.
 */
export function Services({ open, onClose }: Props) {
  const [mounted, setMounted] = useState(open);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      setLeaving(false);
      return;
    }
    if (!mounted) return;
    setLeaving(true);
    const timer = window.setTimeout(() => {
      setMounted(false);
      setLeaving(false);
    }, LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [open, mounted]);

  if (!mounted) return null;
  return <ServicesView leaving={leaving} onClose={onClose} />;
}

function ServicesView({ leaving, onClose }: { leaving: boolean; onClose: () => void }) {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);

  // Foco no conteúdo ao abrir (leitores de tela anunciam o título); devolve ao sair.
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    ref.current?.focus({ preventScroll: true });
    return () => {
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);

  let i = 0;
  const reveal = () => ({ ["--i" as string]: i++ });

  return (
    <section
      ref={ref}
      tabIndex={-1}
      className={`services${leaving ? " services--leaving" : ""}`}
      aria-labelledby="services-title"
      data-no-warp
    >
      <div className="services__inner">
        <header className="services__hero" style={reveal()}>
          <p className="services__eyebrow">{t(s.eyebrow)}</p>
          <h1 id="services-title" className="services__title">
            {t(s.title)}
          </h1>
          <p className="services__lead">{t(s.lead)}</p>
          <div className="services__actions">
            <a className="button button--accent" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              {t(s.whatsapp)}
            </a>
            <a className="button" href={`mailto:${profile.email}`}>
              {t(s.email)}
            </a>
          </div>
        </header>

        <section className="services__block" style={reveal()}>
          <h2 className="services__h2">{t(s.offerTitle)}</h2>
          <div className="services__grid">
            {s.offer.map((item, n) => (
              <article key={n} className="services__card">
                <span className="services__index">{String(n + 1).padStart(2, "0")}</span>
                <h3>{t(item.title)}</h3>
                <p>{t(item.text)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services__block" style={reveal()}>
          <h2 className="services__h2">{t(s.signsTitle)}</h2>
          <ul className="services__list">
            {s.signs.map((sign, n) => (
              <li key={n}>{t(sign)}</li>
            ))}
          </ul>
        </section>

        <section className="services__block" style={reveal()}>
          <h2 className="services__h2">{t(s.experienceTitle)}</h2>
          <p className="services__text">{t(s.experience)}</p>
        </section>

        <section className="services__block" style={reveal()}>
          <h2 className="services__h2">{t(s.stepsTitle)}</h2>
          <ol className="services__steps">
            {s.steps.map((step, n) => (
              <li key={n}>
                <span className="services__index">{String(n + 1).padStart(2, "0")}</span>
                <strong>{t(step.title)}</strong>
                <span>{t(step.text)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="services__block services__partner" style={reveal()}>
          <div>
            <p className="services__eyebrow">{t(s.partnerEyebrow)}</p>
            <h2 className="services__h2">{t(s.partnerTitle)}</h2>
            <p className="services__text">{t(s.partnerText)}</p>
          </div>
          <div className="services__formats">
            {s.formats.map((format, n) => (
              <div key={n} className="services__format">
                <strong>{t(format.title)}</strong>
                <span>{t(format.text)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="services__block services__cta" style={reveal()}>
          <h2 className="services__h2">{t(s.ctaTitle)}</h2>
          <p className="services__text">{t(s.ctaText)}</p>
          <div className="services__actions">
            <a className="button button--accent" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              {t(s.whatsapp)}
            </a>
            <a className="button" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button className="button" onClick={onClose}>
              ← {t(s.back)}
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}
