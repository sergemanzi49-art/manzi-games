const searchInput = document.getElementById("search")

searchInput.addEventListener("keyup", function(){

let filter = searchInput.value.toLowerCase()

let games = document.querySelectorAll(".game")

games.forEach(function(game){

let text = game.innerText.toLowerCase()

if(text.includes(filter)){
game.style.display="block"
}else{
game.style.display="none"
}

})

})