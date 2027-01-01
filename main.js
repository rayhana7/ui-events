/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */


//FRONTEND LINK
   //stap 1: selecteer de Frontend Link en sla deze op in een variabele
let frontendLink = document.querySelector('[href="#frontend"]')

//stap 2: voeg een click event listener toe aan de Frontend Link
frontendLink.addEventListener('click', scaleHandler)

//stap 3: toggle een CSS class op het element om de scale animatie te tonen 
function scaleHandler() {
  frontendLink.classList.toggle('scale')
}


//DESIGN LINK
//stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
//In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

//Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
//_niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {

// Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
designLink.classList.toggle('jump')
}

//extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
//Dit is trouwen geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)


//& LINK
//stap 1: selecteer het &-linkje en sla deze op in een variabele
let andLink = document.querySelector('a[href="#and"]')

//stap 2: voeg een click even listener toe aan het &-linkje
andLink.addEventListener('click', translateHandler)
//stap 3: maak een functie die de CSS-class aan- en uitzet
function translateHandler(){
  andLink.classList.toggle('translate')
}

//Development LINK
//stap 1: selecteer het development-linkje en sla deze op in een variabele
let developmentLink = document.querySelector('a[href="#development"]')

//stap 2: voeg een double click event listener toe aan de Development-link
developmentLink.addEventListener('dblclick', shakeHandler)

//stap 3: maak een functie die de shake-class aan-en uitzet
function shakeHandler() {
  developmentLink.classList.toggle('shake')
}


//SPRINT-5 LINK
//stap 1: selecteer de sprint 5 Link en sla deze op in een variabele
let sprint5Link = document.querySelector('a[href="#sprint-5"]')

//stap 2: voeg een focus event listener toe aan de sprint- 5 link
sprint5Link.addEventListener('focus', colorHandler)

//stap 3: maak een functie die de color-class toevoegt
function colorHandler(){
  sprint5Link.classList.add('color')
}

//FIX LINK
//stap 1: selecteer de fix link en sla deze op in een variabele
let fixLink = document.querySelector('a[href="#fix"]')
//stap 2: voeg een mouseover event toe aan de Fix-link
fixLink.addEventListener('mouseover', textHandler)
//stap 3: maak een functie die de tekst van de Fix-link verandert
function textHandler(){
//verandert de tekst van de Fix-link
  fixLink.textContent = 'Gefixt!'
}

//THE LINK
//stap 1: selcteer de the link en sla deze op in een variabele
let theLink = document.querySelector('a[href="#the"]')
//stap 2: voeg een mouseout event toe aan de the link
theLink.addEventListener('mouseout', rotateHandler)
//stap 3: maak een functie die de the tekst laat draaien wanneer je de muis ervan afhaalt
function rotateHandler () {
//voegt de rotate-class toe aan de the-link
  theLink.classList.add('rotate')
}

//FLOW LINK
//stap 1: selcteer de flow link en sla deze op in een variabele
let flowLink = document.querySelector('a[href="#flow"]')
//stap 2: voeg een mousedown en mouseup event toe aan de flow link
flowLink.addEventListener('mousedown', flipHandler)
flowLink.addEventListener('mouseup', resetFlipHandler)
//stap 3: maak een functie die de flip-class toevoegt
function flipHandler(){
  flowLink.classList.add('flip')
}
function resetFlipHandler(){
  flowLink.classList.remove('flip')
}

//USER LINK
//stap 1: selcteer de user link en sla deze op in een varibele
let userLink = document.querySelector('a[href="#user"]')
//stap 2: voeg een keyup event toe aan de user link
document.addEventListener('keyup', userHandler)
//stap 3: maak een functie die de kleur verandert op basis van de ingedrukte toets
function userHandler (event){
  if (event.key === 'r'){
    userLink.style.color = 'red'
  }
}

//INTERFACE LINK
//stap 1: selecteer de interface link en sla deze op in een variabele
let interfaceLink = document.querySelector('a[href="#interface"]')
//stap 2: voeg een keydown event listener toe aan de interface link
interfaceLink.addEventListener ('keydown', interfaceHandler)
interfaceLink.addEventListener ('keyup', resetInterfaceHandler)
//stap 3: maak een functie aan voor de keydown
function interfaceHandler (event){
  interfaceLink.classList.add('inflate')
}
function resetInterfaceHandler(){
  interfaceLink.classList.remove('inflate')
}

//EVENTS LINK
//stap 1: selecteer de events link en sla deze op in een variabele
let eventsLink = document.querySelector('a[href="#events"]')
//stap 2: voeg een wheel event listener toe aan de events link
eventsLink.addEventListener('wheel', eventsHandler)
//stap 3: maak een functie aan voor het wheel-event
function eventsHandler(event) {
  if (event.deltaY <0) {
    eventsLink.classList.add('bigger')
  } else{
    eventsLink.classList.remove('bigger')
  }
//controleert of je omhoog of omlaag scrolt
}


//INTERACTION LINK
//stap 1: selcteer de onteraction-link en sla deze op in een variabele
let interactionLink = document.querySelector('a[href="#interaction"]')
//stap 2: voeg een mousemove event listener toe aan de interaction link
interactionLink.addEventListener('mousemove', interactionHandler)
//stap 3: maak een functie aan voor het mousemove-event
function interactionHandler(event){
  let x = event.offsetX
//geeft de horizontale positie van je muis binnen de link 
  let y = event.offsetY
//geeft de verticale positie van je muis binnen de link
interactionLink.style.setProperty('--x', `${x}px`)
interactionLink.style.setProperty('--y', `${y}px`)
}



// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...