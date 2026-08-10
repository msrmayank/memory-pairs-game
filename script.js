//20 cards- 10 items
//first select 10 items randomly and store them in an array

const icons =[
    "assets/anchor.png",
    "assets/banggai-cardinalfish.png",
    "assets/clam.png",
    "assets/clownfish.png",
    "assets/compass.png",
    "assets/conch-shell.png",
    "assets/coral.png",
    "assets/dolphin.png",
    "assets/fish (1).png",
    "assets/fish copy 2.png",
    "assets/fish copy.png",
    "assets/fish.png",
    "assets/guppy.png",
    "assets/manta-ray.png",
    "assets/neon-tetra.png",
    "assets/puffer-fish.png",
    "assets/rockfish.png",
    "assets/seahorse.png",
    "assets/seaweed.png",
    "assets/shark.png",
    "assets/shell.png",
    "assets/shell copy.png",
    "assets/ship-wheel.png",
    "assets/starfish.png",
    "assets/sunset.png",
]


let cardsArray = [];

function randomCards() {
    for (let i = 0; i < 10; i++){
        function randomer(){
            let randomIndex = Math.floor(Math.random() * icons.length);
            if (cardsArray.includes(icons[randomIndex])){
                randomer();
            } else {
                cardsArray[i] = icons[randomIndex];
            }
        }
        randomer();
    }
}
randomCards();
console.log(cardsArray);

for(let i = 0; i < 10; i++){
    cardsArray[cardsArray.length] = cardsArray[i];
}

function shuffle(array) {
  // Create a copy to keep the original array immutable
  const shuffled = [...array]; 
  for (let i = shuffled.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i
    const j = Math.floor(Math.random() * (i + 1));
    // Swap elements using array destructuring
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}

let finalArray = shuffle(cardsArray);
console.log(finalArray);


const gameContainer = document.querySelector(".game-container");

let gameStarted = true;
let selectedCards = [];
let boardLocked = false;
let matchedPairs = 0;

const start = document.querySelector(".start");
start.addEventListener('click', ()=>{
    if (gameStarted){
        gameStarted=false;
        gameContainer.classList.remove("not-displayed");
        for (let i = 0; i < 20; i++){
            const newBox= document.createElement("button");
            newBox.classList.add("game-box");
            const newImage= document.createElement("img");
            newImage.src=finalArray[i];
            newImage.classList.add("not-displayed");
            newBox.appendChild(newImage);
            gameContainer.appendChild(newBox);


            newBox.addEventListener("click", ()=> {
                if (boardLocked){} else {
                    if (newBox.firstElementChild.classList.contains("matched")){
                        return;
                    } else {
                        if (newBox.firstElementChild.classList.contains("not-displayed")){
                            newImage.classList.remove("not-displayed");
                            selectedCards.push(newBox);
                            console.log(selectedCards);
                            if (selectedCards.length === 2){
                                boardLocked = true;
                                if (selectedCards[0].firstElementChild.src === selectedCards[1].firstElementChild.src){
                                    console.log("MATCH");
                                    selectedCards[0].firstElementChild.classList.add("matched");
                                    selectedCards[1].firstElementChild.classList.add("matched");
                                    boardLocked = false;
                                    selectedCards = [];
                                    matchedPairs++;
                                    if (matchedPairs === 10){
                                        const p = document.createElement("p");
                                        p.textContent = "YOU WIN!";
                                        gameContainer.appendChild(p);
                                    }
                                } else {
                                    console.log("NO MATCH");
                                    setTimeout(()=>{
                                        selectedCards[0].firstElementChild.classList.add("not-displayed");
                                        selectedCards[1].firstElementChild.classList.add("not-displayed");
                                        selectedCards = [];
                                        boardLocked = false;
                                    },1000);
                                }
                            }
                        }
                    }
                    
                }
            })
        }
    }
})

