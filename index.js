// Variables

let homeScore = 0
let awayScore = 0

let homePoint = document.getElementById("home-display")
let awayPoint = document.getElementById("away-display")

// Home Score Function below

function addOneHome() {
    homeScore += 1
    homePoint.textContent = homeScore
}

function addTwoHome() {
    homeScore += 2
    homePoint.textContent = homeScore
}

function addThreeHome() {
    homeScore += 3
    homePoint.textContent = homeScore
}

// Away Score Function Below

function addOneAway() {
    awayScore += 1
    awayPoint.textContent = awayScore
}

function addTwoAway() {
    awayScore += 2
    awayPoint.textContent = awayScore
}

function addThreeAway() {
    awayScore += 3
    awayPoint.textContent = awayScore
}
