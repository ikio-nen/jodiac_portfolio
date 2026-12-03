import { CLIENTS } from "../data/site";

export default function Clients() {
  return (
    <section className="clients" aria-label="Brands we have worked with">
      <div className="shell clients__inner">
        <p className="mono clients__label">Trusted by teams at</p>
        <div className="clients__marquee">
          <div className="clients__track">
            {[0, 1].map((copy) => (
              <ul className="clients__group" key={copy} aria-hidden={copy === 1}>
                {CLIENTS.map((client) => (
                  <li key={`${copy}-${client}`}>
                    <span>{client}</span>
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
