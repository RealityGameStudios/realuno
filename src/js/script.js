const log = console.log

const Settings = localStorage.getItem("Settings") ? JSON.parse(localStorage.getItem("Settings")) : {
  EasyMode: false,
  HideCards: true,
  Transition: true,
  AutoStart: true,
  GameView: true,
}

const SFX = {
  Pick: new Audio("assets/sfx/pick.mp3"),
}

const quickNav = {
  navPos: document.querySelector(".navPos")
}

const n_cards = 9
const cardsList2 = document.querySelector(".cardsPlayer2")
const cardsList1 = document.querySelector(".cardsPlayer1")

const colors = ["red", "blue", "green", "yellow"]
const nums = ["card0", "card1", "card2", "card3", "card4",
  "card5", "card6", "card7", "card8", "card9",
  "cardblock", "cardreverse", "cardtwocards", "drawfour", "wildcard"]

let cardsLeft = 0
let cardsColor = Math.floor(Math.random() * colors.length)
let cardsN = Math.floor(Math.random() * nums.length)

let MARGINLEFT = 65

let Player1Deck = []
let Player2Deck = []

const playedCard = {
  color: "",
  num: "",
}

const CardsType = localStorage.getItem("CardsType") ? localStorage.getItem("CardsType") : "Default"

let TURN = 1

const navSection = document.querySelector(".navSection")
const gameSection = document.querySelector(".gameSection")

if (Settings.GameView == false) {
  gameSection.style.width =
    (document.querySelector(".game").offsetWidth - document.querySelector(".navSection").offsetWidth) + "px"
}
else {
  cardsList1.style.marginBottom = "25px"
  document.body.classList.add("GameView")
  gameSection.style.opacity = 0
}

function SetCards(cardsList) {
  cardsLeft = 0
  for (let i = 0; i < n_cards; i++) {
    cardsList.innerHTML += `<img 
    src="${cardsList == cardsList1 ? `assets/cards/Cards${CardsType}/${colors[cardsColor]}/${nums[cardsN]}.png` : `assets/cards/default.png`}"
    data-src="assets/cards/Cards${CardsType}/${colors[cardsColor]}/${nums[cardsN]}.png" 
    data-left="${cardsLeft}" 
    data-color="${nums[cardsN] == "wildcard" || nums[cardsN] == "drawfour" ? "" : colors[cardsColor]}"
    data-num="${nums[cardsN]}"
    data-played="false"
    class="rc"
    id="card_${i}"
    tabindex="0"
    alt="">`
    cardsLeft += MARGINLEFT;

    cardsColor = Math.floor(Math.random() * colors.length)
    cardsN = Math.floor(Math.random() * nums.length)

    // cardsList.querySelectorAll("img")[cardsList.querySelectorAll("img").length - 1].style.top =
    // cardsList.querySelector(`.spot${cardsList.querySelectorAll("img").length - 1}`).offsetTop + "px"
  }

  const inter = setInterval(() => {
    cardsList.querySelectorAll("img").forEach((card, ind) => {
      card.style.left = card.dataset.left + "px"
      if (ind == cardsList.querySelectorAll("img").length - 1) clearInterval(inter)
    })
  }, 300)
}

const quickSett = document.querySelector(".quickSett")
const quickSettsJSON = [
  {
    "sett": "EasyMode",
    "title": "Easy mode",

    "sett2": "HideCards",
    "title2": "Hide cards",
  },
  {
    "sett": "Transition",
    "title": "Transition cards",

    "sett2": "AutoStart",
    "title2": "Auto start Mode",
  },

  {
    "sett": "GameView",
    "title": "Game View",

    "sett2": "",
    "title2": "Master",
  },
]

for (let i = 0; i < quickSettsJSON.length; i++) {
  quickSett.innerHTML +=
    `
    
              <div class="quickSettGrp">
                <div class="quickSettItem ${Settings[quickSettsJSON[i].sett]}" data-setting="${quickSettsJSON[i].sett}">
                  <div class="quickSettItemToggle">
                    <div class="quickSettItemToggleBtn"></div>
                  </div>
                  <div class="quickSettItemTitle">
                    <span>${quickSettsJSON[i].title}</span>
                  </div>
                </div>

                <div class="quickSettItem ${Settings[quickSettsJSON[i].sett2]}" data-setting="${quickSettsJSON[i].sett2}">
                  <div class="quickSettItemToggle">
                    <div class="quickSettItemToggleBtn"></div>
                  </div>
                  <div class="quickSettItemTitle">
                    <span>${quickSettsJSON[i].title2}</span>
                  </div>
                </div>
              </div>
  
  `
}

function GetId(str) {
  return Number(str.substring(5))
}

quickNav.navPos.addEventListener("click", () => {
  navSection.style.order = navSection.style.order == "1" ? "2" : "1"
  gameSection.style.order = gameSection.style.order == "2" ? "1" : "2"

  localStorage.setItem("NavPos", navSection.style.order)
})

if (localStorage.getItem("NavPos") == "2") {
  navSection.style.order = "2"
  gameSection.style.order = "1"
}
else {
  document.querySelector(".navSection").style.order = "1"
  gameSection.style.order = "2"
}

window.addEventListener("load", () => {
  SetCards(cardsList1)
  SetCards(cardsList2)

  const cards = document.querySelectorAll(".cards img")
  const currentCard = document.querySelector(".currentCard img")
  const deck = document.querySelector(".deck")
  const currentColor = document.querySelector(".currentColorId .color")

  const navSection = document.querySelector(".navSection")
  const navResizerContainer = document.querySelector(".navResizerContainer")

  const quickSettItems = document.querySelectorAll(".quickSettItem")

  let zInd = 0

  let deckDraw1 = false
  let deckDraw2 = false

  function EasyModeConfig() {
    document.querySelectorAll(`.cardsPlayer${TURN} img`).forEach(turnCard => {
      if (Settings.EasyMode == true) {
        if (!(turnCard.dataset.num == "drawfour" || turnCard.dataset.num == "wildcard")) {
          if (turnCard.dataset.color != playedCard.color && turnCard.dataset.num != playedCard.num) {
            turnCard.classList.add("inactive")
          }
        }
      }

      turnCard.src = turnCard.dataset.src
    })
  }

  let currentRC = colors[Math.floor(Math.random() * colors.length)]
  let currentRN = nums[Math.floor(Math.random() * (nums.length - 5))]

  currentCard.src = `assets/cards/Cards${CardsType}/${currentRC}/${currentRN}.png`

  playedCard.color = currentRC
  playedCard.num = currentRN

  currentColor.id = currentRC

  function Cards1Pos() {
    cardsList1.querySelectorAll("img").forEach(card => {
      card.style.top = `${document.body.offsetHeight - card.offsetHeight - (Settings.GameView == true ? navResizerContainer.offsetHeight : 0)}px`

      if (Settings.Transition == false) {
        card.style.transition = "0s"
      }
    })
  }

  Cards1Pos()

  document.addEventListener("click", e => {
    if (e.target.matches(".cards img")) {
      const cards = e.target

      if (cards.parentElement.classList.contains(`cardsPlayer${TURN}`) && cards.dataset.played == "false") {
        if
          (
          (cards.dataset.color == playedCard.color || cards.dataset.num == playedCard.num) ||
          (cards.dataset.num == "drawfour" || cards.dataset.num == "wildcard")) {

          cards.parentElement.parentElement.appendChild(cards)
          cards.style.top = currentCard.offsetTop + "px"
          cards.style.left = currentCard.offsetLeft + 5 + "px"
          cards.style.zIndex = zInd
          cards.dataset.played = "true"
          cards.classList.remove("rc")

          zInd += 1

          SFX.Pick.play()

          document.querySelector(`#player${TURN}`).className = ""
          document.querySelectorAll(`.cardsPlayer${TURN} img`).forEach(turnCard => {
            if (Settings.EasyMode == true) {
              turnCard.classList.remove("inactive")
            }

            if (Settings.HideCards == true) {
              turnCard.src = "assets/cards/default.png"
            }
          })

          Player1Deck = []
          Player2Deck = []

          function ResetCardsPos(cardsList, Deck) {
            let leftPos = 0
            cardsList.innerHTML = ""
            for (let i = 0; i < Deck.length; i++) {
              Deck[i].id = `card_${i}`
              Deck[i].style.left = leftPos + "px"
              cardsList.appendChild(Deck[i])
              leftPos += MARGINLEFT
            }
          }

          if (document.querySelectorAll(`.cardsPlayer${TURN} img[data-played=false]`).length == 0) {
            document.querySelector(".winnerBoxContainer").classList.add("chooseCAct")
            document.querySelector(".winnerBoxContainer").querySelector(".winnerBoxHeader h1").textContent = `Winner : Player ${TURN}`
          }
          else {
            for (let i = 0; i < document.querySelectorAll(`.cardsPlayer${TURN} img[data-played=false]`).length; i++) {
              if (TURN == 1) {
                Player1Deck.push(
                  document.querySelectorAll(`.cardsPlayer${TURN} img[data-played=false]`)[i]
                )
              }
              else {
                Player2Deck.push(
                  document.querySelectorAll(`.cardsPlayer${TURN} img[data-played=false]`)[i]
                )
              }
            }
          }

          if (cards.dataset.num != "cardblock" && cards.dataset.num != "cardreverse") {
            if (TURN == 1) {
              TURN = 2
              ResetCardsPos(cardsList1, Player1Deck)
            }
            else {
              TURN = 1
              ResetCardsPos(cardsList2, Player2Deck)
            }
          }

          playedCard.num = cards.dataset.num

          if ((cards.dataset.num == "wildcard") || (cards.dataset.num == "drawfour")) {
            if ((cards.dataset.num == "drawfour")) {
              DrawCards(false)
              DrawCards(false)
              DrawCards(false)
              DrawCards(false)
            }
            document.querySelector(".chooseColorContainer").classList.add("chooseCAct")

            document.querySelectorAll(".chooseColorContainer .chooseColorItem").forEach(color => {
              color.addEventListener("click", () => {
                playedCard.color = color.id
                currentColor.id = playedCard.color

                document.querySelector(".chooseColorContainer").classList.remove("chooseCAct")
                EasyModeConfig()
              })
            })
          }
          else if (cards.dataset.num == "cardtwocards") {
            DrawCards(false)
            DrawCards(false)
          }
          else {
            playedCard.color = cards.dataset.color
          }

          EasyModeConfig()

          currentColor.id = playedCard.color
          document.querySelector(`#player${TURN}`).className = "active"
          deckDraw1 = false
          deckDraw2 = false

          document.querySelectorAll(".cards img[data-played=true]").forEach(pCard => {
            pCard.src = pCard.dataset.src
          })

        }
      }
    }
  })

  quickSettItems.forEach(quickSettItem => {
    quickSettItem.addEventListener("click", () => {
      quickSettItem.classList.toggle("true")

      Settings[`${quickSettItem.dataset.setting}`] = Settings[`${quickSettItem.dataset.setting}`] == false ? true : false

      localStorage.setItem("Settings", JSON.stringify(Settings))

      switch (quickSettItem.dataset.setting) {
        case "GameView":
          navSection.style.transition = "0.3s"
          cardsList1.style.marginBottom = cardsList1.style.marginBottom == "25px" ? "0px" : "25px"

          if (!quickSettItem.classList.contains("true")) {
            gameSection.style.opacity = 1
          }

          document.body.classList.toggle("GameView")
          Cards1Pos()
          break;
        case "Transition":
          cardsList1.querySelectorAll("img").forEach(card => {
            if (quickSettItem.classList.contains("true")) card.style.transition = "0.3s"
            else card.style.transition = "0s"
          })
          break;
      }
    })
  })

  function DrawCards(swipe) {
    cardsColor = Math.floor(Math.random() * colors.length)
    cardsN = Math.floor(Math.random() * nums.length)

    let dfC = `<img 
      src="${`assets/cards/Cards${CardsType}/${colors[cardsColor]}/${nums[cardsN]}.png`}"
      data-src="${`assets/cards/Cards${CardsType}/${colors[cardsColor]}/${nums[cardsN]}.png`}"
      data-color="${nums[cardsN] == "wildcard" || nums[cardsN] == "drawfour" ? "" : colors[cardsColor]}"
      data-num="${nums[cardsN]}"
      style="top: ${deck.offsetTop}px; 
      left: ${deck.offsetLeft}px;"
      data-played="false"
      class="rc"
      alt="">`

    let width = 0

    function TurnConfig(cardsList) {
      cardsList.innerHTML += dfC

      const addedCard = cardsList.querySelectorAll("img")[cardsList.querySelectorAll("img").length - 1]

      addedCard.style.top =
        cardsList.querySelectorAll("img[data-played=false]")[cardsList.querySelectorAll("img[data-played=false]").length - 2]
          .offsetTop + "px"

      addedCard.style.left =
        cardsList.querySelectorAll("img[data-played=false]")[cardsList.querySelectorAll("img[data-played=false]").length - 2]
          .offsetLeft + MARGINLEFT + "px"

      addedCard.id = `card_${GetId(cardsList.querySelectorAll("img[data-played=false]")[cardsList.querySelectorAll("img[data-played=false]").length - 2].id) + 1}`

    }

    if (TURN == 1) {
      TurnConfig(cardsList1)


      width = 0
      const allCards = document.querySelectorAll(".cardsPlayer1 img")
      for (let i = 0; i < allCards.length; i++) {
        width += allCards[i].offsetWidth - Number(MARGINLEFT / 2)
      }
    }
    else {
      TurnConfig(cardsList2)
    }

    if (swipe) {
      document.querySelectorAll(`.cardsPlayer${TURN} img`).forEach(turnCard => {
        if (Settings.HideCards == true) {
          turnCard.src = "assets/cards/default.png"
        }
      })

      document.querySelector(`#player${TURN}`).className = ""
      TURN = TURN == 1 ? 2 : 1

      document.querySelector(`#player${TURN}`).className = "active"

      document.querySelectorAll(`.cardsPlayer${TURN} img[data-played=false]`).forEach(turnCard => {
        if (Settings.HideCards == true) {
          turnCard.src = turnCard.dataset.src
        }
      })
    }
  }

  function NavSectionTranslate() {
    navSection.style.transform = `translateY(${window.innerHeight - navResizerContainer.offsetHeight}px)`
    navSection.querySelector(".navSectionContainer").style.height = `${navResizerContainer.offsetHeight}px`
    gameSection.style.opacity = 1
  }

  deck.addEventListener("click", () => { DrawCards(false) })

  let grab = false
  let op = 1
  let yScroll = []

  navResizerContainer.addEventListener("mousedown", () => {
    let y = 0
    grab = true
    navSection.style.transition = "0s"

    function Movement(e) {
      if (grab) {
        y = e.clientY

        if (y <= 0) {
          navSection.style.transform = `translateY(0px)`
        }
        else if (y < window.innerHeight - navResizerContainer.offsetHeight) {
          navSection.style.transform = `translateY(${y}px)`
        }

        yScroll.push(y)
        if (yScroll.length > 3) {
          yScroll.splice(0, 1)
          yScroll.splice(1, 1)
        }

        navSection.classList.add("dragging")
        navSection.querySelector(".navSectionContainer").style.height = `${window.innerHeight - y - navResizerContainer.offsetHeight}px`

        if (Settings.GameView == true) {
          op = `${yScroll[yScroll.length - 2]}`

          gameSection.style.opacity = op / 1000
        }

      }
    }

    function Up() {
      grab = false

      navSection.style.transition = ".3s"
      navSection.classList.remove("dragging")
      navSection.querySelector(".navSectionContainer").style.height = `${window.innerHeight - y - navResizerContainer.offsetHeight}px`

      if (y > 0 && y < window.innerHeight / 2) {
        navSection.style.transform = `translateY(0px)`
        navSection.querySelector(".navSectionContainer").style.height = `${window.innerHeight - navResizerContainer.offsetHeight}px`
      }
      else if (y > window.innerHeight / 2) {
        navSection.style.transform = `translateY(${window.innerHeight - navResizerContainer.offsetHeight}px)`
        gameSection.style.opacity = 1
      }
    }

    document.addEventListener("mousemove", e => Movement(e))
    document.addEventListener("mouseup", Up)
  })

  navResizerContainer.addEventListener("dblclick", NavSectionTranslate)
  document.querySelector(".playBtn").addEventListener("click", NavSectionTranslate)

  window.addEventListener("resize", () => {
    if (Settings.GameView == false) {
      document.querySelector(".gameSection").style.width =
        (document.querySelector(".game").offsetWidth - document.querySelector(".navSection").offsetWidth) + "px"
    }
    else {
      // document.querySelector(".gameSection").style.height = (window.innerHeight - document.querySelector(".navResizerContainer").offsetHeight) + "px"
    }

    if (navSection.style.transform == `translateY(${window.innerHeight - navResizerContainer.offsetHeight}px)`) {
      navSection.style.transform = `translateY(${window.innerHeight - navResizerContainer.offsetHeight}px)`
    }

    Cards1Pos()
  })
})

