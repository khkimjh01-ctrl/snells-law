import React from 'react'
import './ControlPanel.css'

function ControlPanel({
  n1,
  n2,
  criticalAngle,
  incidentAngle,
  refractedAngle,
  isTotalReflection,
  onN1Change,
  onN2Change,
  onIncidentAngleChange,
}) {
  return (
    <div className="control-panel">
      <div className="control-section">
        <h2>매질 설정</h2>
        
        <div className="input-group">
          <label htmlFor="n1">
            매질 1 굴절률 (n₁)
          </label>
          <input
            id="n1"
            type="number"
            min="0.1"
            max="5"
            step="0.1"
            value={n1}
            onChange={(e) => onN1Change(parseFloat(e.target.value) || 1.0)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="n2">
            매질 2 굴절률 (n₂)
          </label>
          <input
            id="n2"
            type="number"
            min="0.1"
            max="5"
            step="0.1"
            value={n2}
            onChange={(e) => onN2Change(parseFloat(e.target.value) || 1.0)}
          />
        </div>
      </div>

      <div className="control-section angle-calc-section">
        <h2>입사각 → 굴절각</h2>
        <div className="input-group">
          <label htmlFor="incident-angle">입사각 (θ₁)</label>
          <input
            id="incident-angle"
            type="number"
            min="0"
            max="90"
            step="0.5"
            value={incidentAngle}
            onChange={(e) => onIncidentAngleChange(parseFloat(e.target.value) ?? 0)}
          />
          <span className="unit">도</span>
        </div>
        <div className="result-item refracted-result">
          <span className="result-label">굴절각 (θ₂):</span>
          <span className="result-value">
            {isTotalReflection ? (
              <span className="warning">전반사 발생</span>
            ) : refractedAngle != null ? (
              `${refractedAngle.toFixed(2)}°`
            ) : (
              '-'
            )}
          </span>
        </div>
      </div>

      <div className="control-section">
        <h2>계산 결과</h2>
        
        {criticalAngle !== null && (
          <>
            <div className="result-item critical-angle-highlight">
              <span className="result-label">전반사가 일어나는 입사각:</span>
              <span className="result-value critical-value">
                {criticalAngle.toFixed(2)}°
              </span>
            </div>
            <div className="result-item">
              <span className="result-label">전반사각 (θc):</span>
              <span className="result-value">
                {criticalAngle.toFixed(2)}°
              </span>
            </div>
          </>
        )}

        <div className="info-box">
          <p>
            입사각이 0°부터 90°까지 변화할 때 굴절각의 변화를 그래프로 표시합니다.
          </p>
          {criticalAngle !== null && (
            <p className="warning-text">
              입사각이 {criticalAngle.toFixed(2)}°를 넘으면 전반사가 발생하며, 
              굴절각은 더 이상 변하지 않습니다.
            </p>
          )}
        </div>

        <div className="formula-box">
          <div className="formula-title">스넬의 법칙</div>
          <div className="formula">
            n₁ × sin(θ₁) = n₂ × sin(θ₂)
          </div>
          {criticalAngle !== null && (
            <div className="formula">
              θc = arcsin(n₂/n₁)
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ControlPanel

