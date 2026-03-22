const pickRandomSuggestion = (moodKey) => {
  const list = MOOD_SUGGESTIONS[moodKey]
  if (!list || list.length === 0) {
    return null
  }
  const index = Math.floor(Math.random() * list.length)
  return list[index]
}

const setBodyMood = (moodKey) => {
  document.body.dataset.mood = moodKey
}

const updateMoodButtons = (activeMoodKey) => {
  const buttons = document.querySelectorAll(".mood-btn")
  buttons.forEach((btn) => {
    const isActive = btn.dataset.mood === activeMoodKey
    btn.setAttribute("aria-pressed", isActive ? "true" : "false")
  })
}

const iconPlaySvg =
  '<svg class="icon-svg icon-svg--inline" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>'

const iconWindSvg =
  '<svg class="icon-svg icon-svg--inline" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.7 7.7a2.5 2.5 0 1 1 3.3 3.3L13 12h5"/><path d="M9.6 17.6a2 2 0 1 1 2.8 2.8L7 20h6"/><path d="M2 12h6.6"/><path d="M2 8h12"/></svg>'

const renderExtra = (item, container) => {
  container.innerHTML = ""
  if (item.extraType === "youtube") {
    const wrap = document.createElement("div")
    wrap.className = "extra-youtube"
    const label = document.createElement("span")
    label.className = "extra-youtube__label extra-label-row"
    label.innerHTML = `${iconPlaySvg}<span class="extra-label-row__text">Ekstra: müzik (YouTube bağlantısı)</span>`
    const link = document.createElement("a")
    link.className = "extra-youtube__link"
    link.href = item.extraUrl
    link.target = "_blank"
    link.rel = "noopener noreferrer"
    link.setAttribute("aria-label", `${item.extraTitle || "YouTube"} — yeni sekmede aç`)
    link.textContent = item.extraTitle || "YouTube’da dinle"
    wrap.appendChild(label)
    wrap.appendChild(link)
    container.appendChild(wrap)
    return
  }
  if (item.extraType === "breathing") {
    const wrap = document.createElement("div")
    wrap.className = "extra-breathing"
    const label = document.createElement("span")
    label.className = "extra-breathing__label extra-label-row"
    label.innerHTML = `${iconWindSvg}<span class="extra-label-row__text">Ekstra: nefes / sakin görsel</span>`
    const img = document.createElement("img")
    img.className = "extra-breathing__img"
    img.src = item.extraUrl
    img.alt = item.extraTitle || "Nefes egzersizi için sakin görsel"
    img.loading = "lazy"
    wrap.appendChild(label)
    wrap.appendChild(img)
    container.appendChild(wrap)
  }
}

const showSuggestionCard = (item) => {
  const card = document.getElementById("suggestion-card")
  const quoteEl = document.getElementById("card-quote")
  const activityEl = document.getElementById("card-activity")
  const extraEl = document.getElementById("card-extra")

  quoteEl.textContent = item.quote
  activityEl.textContent = item.activity
  renderExtra(item, extraEl)

  card.removeAttribute("hidden")
  card.setAttribute("aria-hidden", "false")
  card.classList.remove("suggestion-card--hidden")
  card.classList.remove("suggestion-card--visible")
  void card.offsetWidth
  card.classList.add("suggestion-card--visible")
}

const hideSuggestionCard = () => {
  const card = document.getElementById("suggestion-card")
  card.classList.remove("suggestion-card--visible")
  card.classList.add("suggestion-card--hidden")
  card.setAttribute("aria-hidden", "true")
  card.setAttribute("hidden", "")
}

let currentMoodKey = null

const applySuggestionForMood = (moodKey) => {
  const item = pickRandomSuggestion(moodKey)
  if (!item) {
    return
  }
  currentMoodKey = moodKey
  setBodyMood(moodKey)
  updateMoodButtons(moodKey)
  showSuggestionCard(item)
}

const handleMoodClick = (event) => {
  const btn = event.currentTarget
  const moodKey = btn.dataset.mood
  if (!moodKey) {
    return
  }
  applySuggestionForMood(moodKey)
}

const handleNewSuggestion = () => {
  if (!currentMoodKey) {
    return
  }
  applySuggestionForMood(currentMoodKey)
}

const initMoodButtons = () => {
  const buttons = document.querySelectorAll(".mood-btn")
  buttons.forEach((btn) => {
    btn.addEventListener("click", handleMoodClick)
  })
}

const initRefreshButton = () => {
  const btn = document.getElementById("btn-new-suggestion")
  btn.addEventListener("click", handleNewSuggestion)
}

const init = () => {
  hideSuggestionCard()
  initMoodButtons()
  initRefreshButton()
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init)
} else {
  init()
}
