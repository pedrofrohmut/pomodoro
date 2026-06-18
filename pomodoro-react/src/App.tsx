import { useEffect, useRef, useState } from "react"

enum TimerType {
  POMODORO = "pomodoro",
  SHORT_BREAK = "short-break",
  LONG_BREAK = "long-break"
}

const SECOND = 1000
const MINUTE = 60 * SECOND

const formatTime = (n: number): string => {
  if (n <= 0) {
    return "00:00"
  }

  const totalSec = n / SECOND
  const nMin = Math.floor(totalSec / 60)
  const nSec = totalSec % 60

  const fmtMin = nMin < 10 ? "0" + nMin : nMin
  const fmtSec = nSec < 10 ? "0" + nSec : nSec
  return `${fmtMin}:${fmtSec}`
}

const App = () => {
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const [timerType, setTimerType] = useState<TimerType>(TimerType.POMODORO)
  const [timerN, setTimerN] = useState<number>(25 * MINUTE)
  const [formatted, setFormatted] = useState<string>("99:99")

  const timerInterval = useRef<number>(0)

  const stopIt = () => {
    setIsRunning(false)
    clearInterval(timerInterval.current)
  }

  const setStarterTimer = (type: TimerType) => {
    switch (type) {
      case TimerType.POMODORO:
        setTimerN(25 * MINUTE)
        break
      case TimerType.SHORT_BREAK:
        setTimerN(5 * MINUTE)
        break
      case TimerType.LONG_BREAK:
        setTimerN(15 * MINUTE)
        break
    }
  }

  const handleChangeTimer = (type: TimerType) => {
    stopIt()
    setTimerType(type)
    setStarterTimer(type)
  }

  const handleStartStop = () => {
    if (isRunning) {
      stopIt()
      return
    }

    if (timerN <= 0) {
      setStarterTimer(timerType)
      return
    }

    setIsRunning(true)
    timerInterval.current = setInterval(() => {
      setTimerN((prev) => (prev > 0 ? prev - SECOND : prev))
    }, 20)
  }

  useEffect(() => {
    if (timerN === 0) {
      stopIt()
    }
    setFormatted(formatTime(timerN))
  }, [timerN])

  const handleStartText = (): string => (isRunning ? "Pause" : timerN > 0 ? "Start" : "Reset")

  return (
    <div className="clock-wrapper">
      <h1 className="pomodoro-title">Pomodoro</h1>

      <div className="clock-container">
        <div className="option-buttons">
          <button
            className={timerType === TimerType.POMODORO ? "active" : ""}
            onClick={() => handleChangeTimer(TimerType.POMODORO)}
          >
            Pomodoro
          </button>
          <button
            className={timerType === TimerType.SHORT_BREAK ? "active" : ""}
            onClick={() => handleChangeTimer(TimerType.SHORT_BREAK)}
          >
            Short Break
          </button>
          <button
            className={timerType === TimerType.LONG_BREAK ? "active" : ""}
            onClick={() => handleChangeTimer(TimerType.LONG_BREAK)}
          >
            Long Break
          </button>
        </div>

        <div className="display">{formatted}</div>

        <button onClick={handleStartStop} className="start">
          {handleStartText()}
        </button>
      </div>
    </div>
  )
}

export default App
