let card = document.querySelector('.card');
let player = document.querySelector('audio');
let abs = card.addEventListener('click',(tip)=>{
    console.log("clicked");
    console.log(tip);
    player.play();
})