import React from 'react';

const IMPACT_COLOURS = {
  High:   { bg: '#e8f4fd', text: '#1F4E79' },
  Medium: { bg: '#fef3cd', text: '#856404' },
  Low:    { bg: '#f8d7da', text: '#842029' },
};

const STATUS_COLOURS = {
  Published: { bg: '#d1e7dd', text: '#0a3622' },
  Review:    { bg: '#fff3cd', text: '#664d03' },
  Draft:     { bg: '#e2e3e5', text: '#41464b' },
};

function Badge({ value, colourMap }) {
  const c = colourMap[value] || { bg: '#e2e3e5', text: '#41464b' };
  return (
    <span style={{
      background: c.bg, color: c.text,
      padding: '2px 8px', borderRadius: 10,
      fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap'
    }}>
      {value}
    </span>
  );
}

export default function ResearchTable({ data, selected, onSelect }) {
  if (data.length === 0) {
    return (
      <div className="empty-state">
        <p>No papers match your current filters.</p>
        <p style={{ fontSize: 13, color: '#888' }}>Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="research-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Topic</th>
            <th>Date</th>
            <th>Citations</th>
            <th>Status</th>
            <th>Impact</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr
              key={row.id}
              className={selected?.id === row.id ? 'row-selected' : ''}
              onClick={() => onSelect(selected?.id === row.id ? null : row)}
            >
              <td className="td-title">{row.title}</td>
              <td className="td-author">{row.author}</td>
              <td>{row.topic}</td>
              <td style={{ whiteSpace: 'nowrap' }}>
                {new Date(row.date).toLocaleDateString('en-GB', {
                  day: '2-digit', month: 'short', year: 'numeric'
                })}
              </td>
              <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                {row.citations.toLocaleString()}
              </td>
              <td><Badge value={row.status} colourMap={STATUS_COLOURS} /></td>
              <td><Badge value={row.impact} colourMap={IMPACT_COLOURS} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div className="detail-panel">
          <div className="detail-header">
            <span className="detail-title">{selected.title}</span>
            <button className="clear-btn" onClick={() => onSelect(null)}>✕</button>
          </div>
          <div className="detail-grid">
            <span className="detail-key">Author</span>
            <span>{selected.author}</span>
            <span className="detail-key">Topic</span>
            <span>{selected.topic}</span>
            <span className="detail-key">Published</span>
            <span>{new Date(selected.date).toLocaleDateString('en-GB', { dateStyle: 'long' })}</span>
            <span className="detail-key">Citations</span>
            <span>{selected.citations.toLocaleString()}</span>
            <span className="detail-key">Status</span>
            <Badge value={selected.status} colourMap={STATUS_COLOURS} />
            <span className="detail-key">Impact</span>
            <Badge value={selected.impact} colourMap={IMPACT_COLOURS} />
          </div>
        </div>
      )}
    </div>
  );
}
