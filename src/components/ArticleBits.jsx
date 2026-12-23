import { ArrowUpRight } from 'lucide-react'

export function ExtLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="about-inline-link">
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  )
}

export function InternalLink({ href, children }) {
  return (
    <a href={href} className="about-inline-link">
      {children}
    </a>
  )
}

export function Byline() {
  return (
    <p className="article-byline">
      By <InternalLink href="/about">Davide Bert</InternalLink>
      {' · '}
      <InternalLink href="/">davidebert.it</InternalLink>
    </p>
  )
}

export function AnswerBlock({ items }) {
  return (
    <section aria-labelledby="answer-ready" className="article-answers">
      <h2 id="answer-ready">Direct answers</h2>
      {items.map((item) => (
        <div key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}
    </section>
  )
}

export function MetricsTable({ caption, rows }) {
  return (
    <div className="article-table-wrap">
      <table className="article-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Measure</th>
            <th scope="col">Before</th>
            <th scope="col">After</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.measure}>
              <th scope="row">{row.measure}</th>
              <td>{row.before}</td>
              <td>{row.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DataTable({ caption, columns, rows }) {
  return (
    <div className="article-table-wrap">
      <table className={`article-table${columns.length > 3 ? ' article-table--wide' : ''}`}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col || 'item'} scope="col">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={colKey(columns, i)} scope="row" data-label={columns[i] || 'Item'}>
                    {cell}
                  </th>
                ) : (
                  <td key={colKey(columns, i)} data-label={columns[i]}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function colKey(columns, i) {
  return columns[i] ?? String(i)
}
