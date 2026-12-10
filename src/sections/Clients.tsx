import { CLIENT_LOGOS } from "../data/site";

export default function Clients() {
  return (
    <section className="clients" aria-label="Brands we have worked with">
      <div className="shell clients__inner">
        <p className="mono clients__label">Trusted by teams at</p>
        <div className="clients__marquee">
          <div className="clients__track">
            {[0, 1].map((copy) => (
              <ul className="clients__group" key={copy} aria-hidden={copy === 1}>
                {CLIENT_LOGOS.map((client) => (
                  <li key={`${copy}-${client.name}`}>
                    <span className={`client-logo client-logo--${client.style ?? "display"}`}>
                      <span className="client-logo__mark" aria-hidden="true">
                        {client.mark}
                      </span>
                      <span className="client-logo__word">{client.name}</span>
                    </span>
                    <i aria-hidden="true">✦</i>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
