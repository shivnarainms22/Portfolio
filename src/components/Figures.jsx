const base = import.meta.env.BASE_URL;

function Visual({ item }) {
  switch (item.id) {
    case "rankflow":
      return <a href={base + "fieldwork.png"} target="_blank" rel="noreferrer">
        <img loading="lazy" width="1340" height="860" src={base + "fieldwork.png"} alt="Open the Fieldwork storefront screenshot with its recommendation panel" />
      </a>;
    case "continuity":
      return <a className="brief" href={base + "continuity.png"} target="_blank" rel="noreferrer">
        <img loading="lazy" width="1440" height="2115" src={base + "continuity.png"} alt="Streaming incident timeline and rebuffering chart" />
        <span>Open full report ↗</span>
      </a>;
    case "settle":
      return <div className="diagram">
        <div className="eyebrow">Invoice approval workflow</div>
        <div className="flow"><span>Agent proposes action</span> → <span>Policy check</span></div>
        <div className="branch" aria-hidden="true" />
        <div className="flow outcomes"><span>Execute</span><span>Ask a person</span><span>Block</span></div>
        <p>Human interventions</p>
        <div className="comparison">15 without memory → 5 with memory</div>
      </div>;
    case "tinylm":
      return <div className="diagram">
        <table>
          <caption className="eyebrow">Average accuracy · 8B training tokens</caption>
          <thead><tr><th>Attention</th><th>AdamW</th><th>Muon</th></tr></thead>
          <tbody>
            <tr><th scope="row">MHA</th><td>43.62%</td><td>44.63%</td></tr>
            <tr><th scope="row">MLA</th><td>44.11%</td><td className="best">45.14%</td></tr>
          </tbody>
        </table>
        <p>MLA + Muon gained 1.52 points over MHA + AdamW on the corrected data.</p>
      </div>;
    default: {
      const max = Math.max(...item.rows.map(row => row[1]));
      return <div className="chart">
        <div className="eyebrow">{item.chart}</div>
        {item.rows.map(([label, value]) =>
          <div key={label} className="bar">
            <span>{label}</span>
            <div><div style={{ width: value / max * 100 + "%" }} /></div>
            <strong>{value}{item.unit}</strong>
          </div>
        )}
      </div>;
    }
  }
}

export function Figure({ item }) {
  return <figure>
    <Visual item={item} />
    <figcaption>{item.caption}</figcaption>
  </figure>;
}

export function RankFlowEvidence() {
  return <div className="evidence">
    <div className="eyebrow">Event path</div>
    <div className="flow"><span>Go API</span> → <span>Kafka</span> → <span>Redis + Parquet</span></div>
    <div className="eyebrow">OTTO · weighted Recall@20</div>
    <div className="comparison">56.80% heuristic → 57.21% LightGBM</div>
    <p>Local load test · 252,000 reads · 63,000 writes · 153 degraded reads</p>
  </div>;
}

export function KnowledgeGraph() {
  return <figure className="graph">
    <svg viewBox="0 0 480 230" role="img" aria-label="Illustration of a path from a variant to a gene, a protein and a pathway">
      <g fill="none" stroke="#605a50" strokeWidth="1.4">
        <path d="M20 45L75 120 45 192 174 72 140 20 20 45M174 72L265 24 362 54 442 30 407 108 451 183 332 208 294 150 195 202 75 120M265 24L294 150 362 54M195 202L174 72M451 183L294 150"/>
        <path d="M75 120L174 72 294 150 407 108" stroke="currentColor" strokeWidth="3"/>
      </g>
      {[[20,45],[45,192],[140,20],[265,24],[362,54],[442,30],[451,183],[332,208],[195,202]].map(([x,y]) =>
        <circle key={x} cx={x} cy={y} r="5" fill="#787065" />)}
      {[[75,120,"Variant"],[174,72,"Gene"],[294,150,"Protein"],[407,108,"Pathway"]].map(([x,y,label]) =>
        <g key={label} transform={`translate(${x} ${y})`}>
          <circle r="16" fill="#382e20" stroke="currentColor" /><circle r="6" fill="currentColor" />
          <text y="-26" textAnchor="middle" stroke="#131315" strokeWidth="6" paintOrder="stroke" fill="#fff">{label}</text>
        </g>)}
    </svg>
    <figcaption>Illustrative path through the Neo4j knowledge graph</figcaption>
  </figure>;
}
