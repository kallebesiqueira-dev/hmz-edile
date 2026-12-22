import { BUSINESS } from "@/lib/contact";

export function Company() {
  return (
    <section className="section section-white" id="azienda">
      <div className="shell company-grid">
        <div>
          <h2 className="section-title">L&apos;impresa, da vicino.</h2>
          <div className="section-rule" />
        </div>
        <div>
          <p className="company-body company-lead">
            {BUSINESS.legalName} esegue lavori residenziali di edilizia e finiture a{" "}
            {BUSINESS.area}. Un solo riferimento, dal primo confronto alla consegna in cantiere.
          </p>
          <div className="company-facts">
            <div className="company-fact">
              <strong>{BUSINESS.inItalySince}</strong>
              <p className="company-body">In Italia dal</p>
            </div>
            <div className="company-fact">
              <strong>{BUSINESS.yearsInBusiness} anni</strong>
              <p className="company-body">Impresa da</p>
            </div>
            <div className="company-fact">
              <strong>Milano</strong>
              <p className="company-body">E provincia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
