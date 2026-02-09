import React, { useState, useMemo } from 'react'
import SnellsLawCanvas from './components/SnellsLawCanvas'
import ControlPanel from './components/ControlPanel'
import './App.css'

function App() {
  const [n1, setN1] = useState(1.0) // 첫 번째 매질의 굴절률
  const [n2, setN2] = useState(1.5) // 두 번째 매질의 굴절률
  const [incidentAngle, setIncidentAngle] = useState(30) // 입사각 (도)

  // 전반사각 계산
  const criticalAngle = useMemo(() => {
    if (n1 > n2) {
      const criticalAngleRad = Math.asin(n2 / n1)
      return (criticalAngleRad * 180) / Math.PI
    }
    return null
  }, [n1, n2])

  // 입사각에 따른 굴절각 데이터 생성 (0도부터 90도까지)
  const angleData = useMemo(() => {
    const data = []
    const maxAngle = criticalAngle !== null ? criticalAngle : 90
    
    for (let incidentAngle = 0; incidentAngle <= 90; incidentAngle += 0.5) {
      if (incidentAngle <= maxAngle) {
        const angleRad = (incidentAngle * Math.PI) / 180
        const sinRefracted = (n1 / n2) * Math.sin(angleRad)
        
        if (Math.abs(sinRefracted) <= 1) {
          const refractedAngleRad = Math.asin(sinRefracted)
          const refractedAngle = (refractedAngleRad * 180) / Math.PI
          data.push({ incidentAngle, refractedAngle, isTotalReflection: false })
        } else {
          // 전반사 발생
          data.push({ incidentAngle, refractedAngle: 90, isTotalReflection: true })
        }
      } else {
        // 전반사각 이후 - 굴절각은 90도로 고정
        data.push({ incidentAngle, refractedAngle: 90, isTotalReflection: true })
      }
    }
    
    return data
  }, [n1, n2, criticalAngle])

  // 입력된 입사각에 대한 굴절각 계산
  const { refractedAngle, isTotalReflection } = useMemo(() => {
    const angleRad = (incidentAngle * Math.PI) / 180
    const sinRefracted = (n1 / n2) * Math.sin(angleRad)
    if (Math.abs(sinRefracted) > 1) {
      return { refractedAngle: null, isTotalReflection: true }
    }
    const refractedAngleRad = Math.asin(sinRefracted)
    return {
      refractedAngle: (refractedAngleRad * 180) / Math.PI,
      isTotalReflection: false,
    }
  }, [n1, n2, incidentAngle])

  return (
    <div className="app">
      <header className="app-header">
        <h1>스넬의 법칙 시각화</h1>
        <p className="subtitle">입사각에 따른 굴절각 그래프</p>
      </header>
      
      <div className="app-container">
        <ControlPanel
          n1={n1}
          n2={n2}
          criticalAngle={criticalAngle}
          incidentAngle={incidentAngle}
          refractedAngle={refractedAngle}
          isTotalReflection={isTotalReflection}
          onN1Change={setN1}
          onN2Change={setN2}
          onIncidentAngleChange={setIncidentAngle}
        />
        
        <SnellsLawCanvas
          n1={n1}
          n2={n2}
          angleData={angleData}
          criticalAngle={criticalAngle}
        />
      </div>
    </div>
  )
}

export default App

