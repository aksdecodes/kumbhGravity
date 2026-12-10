import { useLanguage } from '../../hooks/useLanguage';

function statusClass(status) {
  if (status === 'VERIFIED') return 'badge-verified';
  if (status === 'CANCELLED') return 'badge-closed';
  return 'badge-open';
}

export default function PassCard({ pass, onCancel, onVerify, actionsDisabled }) {
  const { t } = useLanguage();

  return (
    <article className="card pass-card">
      <div className="pass-code-banner">
        <div>
          <div className="card__meta">{t.passCodeLabel}</div>
          <div className="pass-code-text">{pass.passCode}</div>
        </div>
        <span className={`badge ${statusClass(pass.status)}`}>{pass.status}</span>
      </div>

      <div className="card__meta">
        <div>
          <strong>{t.leadPilgrimLabel}:</strong> {pass.leadName} ({pass.leadMobile})
        </div>
        <div>
          <strong>{t.targetCity}:</strong> {pass.targetCity} • <strong>{t.visitDate}:</strong> {pass.visitDate}
        </div>
        <div>
          <strong>{t.groupSizeLabel}:</strong> {pass.groupSize} • <strong>{t.arrivalMode}:</strong> {pass.arrivalMode}
          {pass.vehicleNumber ? ` (${pass.vehicleNumber})` : ''}
        </div>
        {pass.preferredGhatCode && (
          <div>
            <strong>{t.preferredGhat}:</strong> {pass.preferredGhatCode}
          </div>
        )}
        <div>
          <strong>{t.emergencyContactName}:</strong> {pass.emergencyContactName} ({pass.emergencyContactPhone})
        </div>
      </div>

      <table className="members-table">
        <thead>
          <tr>
            <th>#</th>
            <th>{t.memberName}</th>
            <th>{t.memberAge}</th>
            <th>{t.memberGender}</th>
            <th>{t.memberIdLast4}</th>
          </tr>
        </thead>
        <tbody>
          {pass.members.map((m, idx) => (
            <tr key={m.id || idx}>
              <td>{idx + 1}</td>
              <td>{m.fullName}</td>
              <td>{m.age}</td>
              <td>{m.gender}</td>
              <td>{m.idProofLast4 || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
          {t.printPassBtn}
        </button>

        {onCancel && pass.status === 'ACTIVE' && (
          <button
            type="button"
            className="btn btn-danger"
            disabled={actionsDisabled}
            onClick={() => onCancel(pass.passCode)}
          >
            {t.cancelPassBtn}
          </button>
        )}

        {onVerify && pass.status === 'ACTIVE' && (
          <button
            type="button"
            className="btn btn-saffron"
            disabled={actionsDisabled}
            onClick={() => onVerify(pass.passCode)}
          >
            {t.markVerifiedBtn}
          </button>
        )}
      </div>
    </article>
  );
}
