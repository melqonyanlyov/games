const start = document.querySelector(".menu .control .btn.start");
const exit = document.querySelector(".menu .control .btn.exit");
const soundTrue = new Audio(`../Games/music/clickWord.mp3`);
console.log(soundTrue)

start.onclick = () => {
    soundTrue.play();
    soundTrue.onended = () => {
        location.href = `../Games/GameRooms/rooms1.html`;
    }
}
exit.onclick = () => {
    document.close();
}

