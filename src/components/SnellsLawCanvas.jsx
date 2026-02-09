import React, { useRef, useEffect } from 'react'
import './SnellsLawCanvas.css'

function SnellsLawCanvas({
  n1,
  n2,
  angleData,
  criticalAngle,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    // 배경 지우기
    ctx.clearRect(0, 0, width, height)

    // 그래프 영역 설정
    const padding = { top: 60, right: 60, bottom: 80, left: 80 }
    const graphWidth = width - padding.left - padding.right
    const graphHeight = height - padding.top - padding.bottom
    const graphX = padding.left
    const graphY = padding.top

    // 배경 그리기
    ctx.fillStyle = '#f8f9fa'
    ctx.fillRect(graphX, graphY, graphWidth, graphHeight)

    // 격자 그리기
    ctx.strokeStyle = '#e0e0e0'
    ctx.lineWidth = 1

    // 수평 격자 (굴절각)
    for (let i = 0; i <= 10; i++) {
      const y = graphY + (graphHeight / 10) * i
      ctx.beginPath()
      ctx.moveTo(graphX, y)
      ctx.lineTo(graphX + graphWidth, y)
      ctx.stroke()
    }

    // 수직 격자 (입사각)
    for (let i = 0; i <= 9; i++) {
      const x = graphX + (graphWidth / 9) * i
      ctx.beginPath()
      ctx.moveTo(x, graphY)
      ctx.lineTo(x, graphY + graphHeight)
      ctx.stroke()
    }

    // 축 그리기
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 2

    // X축 (입사각)
    ctx.beginPath()
    ctx.moveTo(graphX, graphY + graphHeight)
    ctx.lineTo(graphX + graphWidth, graphY + graphHeight)
    ctx.stroke()

    // Y축 (굴절각)
    ctx.beginPath()
    ctx.moveTo(graphX, graphY)
    ctx.lineTo(graphX, graphY + graphHeight)
    ctx.stroke()

    // 축 라벨
    ctx.fillStyle = '#333'
    ctx.font = 'bold 16px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('입사각 θ₁ (도)', width / 2, height - 20)

    ctx.save()
    ctx.translate(30, height / 2)
    ctx.rotate(-Math.PI / 2)
    ctx.fillText('굴절각 θ₂ (도)', 0, 0)
    ctx.restore()

    // 눈금 표시
    ctx.fillStyle = '#666'
    ctx.font = '12px Arial'
    ctx.textAlign = 'center'

    // X축 눈금 (입사각: 0, 10, 20, ..., 90)
    for (let i = 0; i <= 9; i++) {
      const angle = i * 10
      const x = graphX + (graphWidth / 9) * i
      ctx.fillText(angle.toString(), x, graphY + graphHeight + 20)
    }

    // Y축 눈금 (굴절각: 0, 10, 20, ..., 90)
    ctx.textAlign = 'right'
    for (let i = 0; i <= 9; i++) {
      const angle = 90 - i * 10
      const y = graphY + (graphHeight / 9) * i
      ctx.fillText(angle.toString(), graphX - 10, y + 4)
    }

    // 그래프 그리기
    if (angleData.length > 0) {
      ctx.strokeStyle = '#2196F3'
      ctx.lineWidth = 3
      ctx.beginPath()

      let firstPoint = true
      let lastRefractedAngle = null

      for (const point of angleData) {
        const x = graphX + (point.incidentAngle / 90) * graphWidth
        const y = graphY + graphHeight - (point.refractedAngle / 90) * graphHeight

        if (firstPoint) {
          ctx.moveTo(x, y)
          firstPoint = false
        } else {
          // 전반사가 시작되는 지점에서 수평선으로 전환
          if (point.isTotalReflection && !angleData[angleData.indexOf(point) - 1]?.isTotalReflection) {
            // 전반사 시작점까지 선 그리기
            ctx.lineTo(x, y)
            // 전반사 영역은 수평선으로
            ctx.lineTo(graphX + graphWidth, y)
            break
          } else if (!point.isTotalReflection) {
            ctx.lineTo(x, y)
          }
        }
        lastRefractedAngle = point.refractedAngle
      }

      ctx.stroke()

      // 전반사 영역 표시
      if (criticalAngle !== null) {
        const criticalX = graphX + (criticalAngle / 90) * graphWidth
        const criticalY = graphY + graphHeight - (90 / 90) * graphHeight

        // 전반사 영역 배경
        ctx.fillStyle = 'rgba(231, 76, 60, 0.1)'
        ctx.fillRect(criticalX, graphY, graphWidth - (criticalAngle / 90) * graphWidth, graphHeight)

        // 전반사각 수직선
        ctx.strokeStyle = '#e74c3c'
        ctx.lineWidth = 2
        ctx.setLineDash([5, 5])
        ctx.beginPath()
        ctx.moveTo(criticalX, graphY)
        ctx.lineTo(criticalX, graphY + graphHeight)
        ctx.stroke()
        ctx.setLineDash([])

        // 전반사가 일어나는 입사각 라벨 (그래프 위)
        ctx.fillStyle = '#e74c3c'
        ctx.font = 'bold 14px Arial'
        ctx.textAlign = 'center'
        ctx.fillText(`전반사가 일어나는 입사각: ${criticalAngle.toFixed(1)}°`, criticalX, graphY - 10)
        // X축 아래에 입사각 값 표시
        ctx.fillStyle = '#c0392b'
        ctx.font = '12px Arial'
        ctx.fillText(`${criticalAngle.toFixed(1)}°`, criticalX, graphY + graphHeight + 45)
      }

      // 데이터 포인트 표시 (선택적)
      ctx.fillStyle = '#2196F3'
      for (let i = 0; i < angleData.length; i += 18) {
        const point = angleData[i]
        if (!point.isTotalReflection || i === 0) {
          const x = graphX + (point.incidentAngle / 90) * graphWidth
          const y = graphY + graphHeight - (point.refractedAngle / 90) * graphHeight
          ctx.beginPath()
          ctx.arc(x, y, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    // 제목
    ctx.fillStyle = '#333'
    ctx.font = 'bold 18px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(`입사각에 따른 굴절각 변화 (n₁ = ${n1.toFixed(2)}, n₂ = ${n2.toFixed(2)})`, width / 2, 30)
  }, [n1, n2, angleData, criticalAngle])

  return (
    <div className="canvas-container">
      <canvas
        ref={canvasRef}
        width={900}
        height={700}
        className="snells-law-canvas"
      />
    </div>
  )
}

export default SnellsLawCanvas
