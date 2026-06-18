const startBtn = document.getElementById("start-btn")
const sessionBtn = document.getElementById("session-btn")
const shortBreakBtn = document.getElementById("short-break-btn")
const longBreakBtn = document.getElementById("long-break-btn")
const displayMinSpan = document.getElementById("display-min")
const displaySecSpan = document.getElementById("display-sec")

// Session enum
const SESSION = "session"
const SHORT_BREAK = "short_break"
const LONG_BREAK = "long_break"

// Initial state
let minutes = 25
let seconds = 0
let running = false
let sessionType = SESSION
let interval

const setMin = (x) => {
  minutes = x
  displayMinSpan.textContent = x
}

const setSec = (x) => {
  seconds = x
  displaySecSpan.textContent = seconds < 10 ? ("0" + seconds) : seconds
}

const decTime = () => {
  if (seconds === 0) {
    setMin(minutes - 1)
    setSec(59)
  } else {
    setSec(seconds - 1)
  }
}

const startTimer = () => {
  interval = setInterval(() => {
    if (minutes <= 0 && seconds <= 0) {
      clearInterval(interval)
      startBtn.textContent = "Reset"
      running = false
      return
    }

    decTime()
  }, 1000)
}

const pauseTimer = () => {
  clearInterval(interval)
}

const resetWith = (min, sec, type) => {
  setMin(min)
  setSec(sec)
  sessionType = type
  running = false
  startBtn.textContent = "Start"
  clearInterval(interval)
}

const resetTimer = () => {
  switch (sessionType) {
  case SESSION:
    resetWith(25, 0, SESSION)
    break
  case SHORT_BREAK:
    resetWith(5, 0, SHORT_BREAK)
    break
  case LONG_BREAK:
    resetWith(15, 0, LONG_BREAK)
    break
  }
}

startBtn.addEventListener("click", () => {
  if (running) {
    pauseTimer()
    startBtn.textContent = "Start"
    running = false
    return
  }

  if (minutes === 0 && seconds === 0) {
    resetTimer()
    return
  }

  startTimer()
  startBtn.textContent = "Pause"
  running = true
})

sessionBtn.addEventListener("click", () => {
  resetWith(25, 0, SESSION)
})

shortBreakBtn.addEventListener("click", () => {
  resetWith(5, 0, SHORT_BREAK)
})

longBreakBtn.addEventListener("click", () => {
  resetWith(15, 0, LONG_BREAK)
})

const main = () => {
  setMin(minutes)
  setSec(seconds)
}

main()
