export default function ConflictsPage({ conflicts }) {
  const errors   = conflicts.filter(c => c.severity === 'error');
  const warnings = conflicts.filter(c => c.severity === 'warning');

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%' }}>
      <div className="page-header">
        <div>
          <div className="page-title">Conflict Detection</div>
          <div className="page-subtitle">{errors.length} errors · {warnings.length} warnings</div>
        </div>
      </div>

      {conflicts.length === 0 ? (
        <div className="no-conflicts">
          <div className="icon">✅</div>
          <div className="text">No conflicts detected</div>
          <div style={{ fontSize:12, color:'#334155' }}>All assignments look good</div>
        </div>
      ) : (
        <div className="conflicts-container">
          {errors.length > 0 && (
            <>
              <div style={{ fontSize:11, fontWeight:600, color:'#f87171', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:4 }}>
                🔴 Errors ({errors.length})
              </div>
              {errors.map((c, i) => (
                <div key={i} className="conflict-card conflict-error">
                  <span className="conflict-icon">🔴</span>
                  <div>
                    <div className="conflict-type">{c.type}</div>
                    <div className="conflict-msg">{c.msg}</div>
                  </div>
                </div>
              ))}
            </>
          )}
          {warnings.length > 0 && (
            <>
              <div style={{ fontSize:11, fontWeight:600, color:'#fbbf24', textTransform:'uppercase', letterSpacing:'0.08em', margin:'12px 0 4px' }}>
                🟡 Warnings ({warnings.length})
              </div>
              {warnings.map((c, i) => (
                <div key={i} className="conflict-card conflict-warning">
                  <span className="conflict-icon">🟡</span>
                  <div>
                    <div className="conflict-type">{c.type}</div>
                    <div className="conflict-msg">{c.msg}</div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
