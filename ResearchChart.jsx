import React, { useMemo } from 'react';

const TOPIC_COLOURS = {
  'AI Safety':   '#1F4E79',
  'Economics':   '#D85A30',
  'Finance':     '#1D9E75',
  'Healthcare':  '#7F77DD',
  'Technology':  '#EF9F27',
};

export default function ResearchChart({ data }) {
  const topicCounts = useMemo(() => {
    const counts = {};
    data.forEach(r => {
      counts[r.topic] = (counts[r.topic] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1]);
  }, [data]);

  const citationsByTopic = useMemo(() => {
    const counts = {};
    data.forEach(r => {
      counts[r.topic] = (counts[r.topic] || 0) + r.citations;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1]);
  }, [data]);

  const maxCount    = Math.max(...topicCounts.map(([, c]) => c), 1);
  const maxCitations = Math.max(...citationsByTopic.map(([, c]) => c), 1);

  if (data.length === 0) return null;

  return (
    <div className="chart-row">

      {/* Papers by topic */}
      <div className="chart-card">
        <h3 className="chart-title">Papers by topic</h3>
        <div className="bar-list">
          {topicCounts.map(([topic, count]) => (
            <div key={topic} className="bar-row">
              <span className="bar-label">{topic}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${(count / maxCount) * 100}%`,
                    background: TOPIC_COLOURS[topic] || '#888'
                  }}
                />
              </div>
              <span className="bar-value">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Citations by topic */}
      <div className="chart-card">
        <h3 className="chart-title">Citations by topic</h3>
        <div className="bar-list">
          {citationsByTopic.map(([topic, total]) => (
            <div key={topic} className="bar-row">
              <span className="bar-label">{topic}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${(total / maxCitations) * 100}%`,
                    background: TOPIC_COLOURS[topic] || '#888'
                  }}
                />
              </div>
              <span className="bar-value">{total.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
