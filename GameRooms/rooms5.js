const letters = document.querySelectorAll(".game .letter");
const banner = document.querySelector(".game .display .banner5");
const coin = document.querySelector(".game .coin .block");
const next = document.querySelector(".game .next4");
const person = document.querySelector(".game.room5 .person");
const lock = document.querySelector(".game.room5 .lock");
const lock2 = document.querySelector(".game.room5 .lock.l2");
const question = document.querySelector(".game.room5 .question");
const question2 = document.querySelector(".game.room5 .question.q2");

let lockBool = false;

const soundTrue = new Audio(`../music/clickWord.mp3`);
let soundWord = () => {
    soundTrue.play();
    soundTrue.currentTime = 0;
}

const soundFalse = new Audio(`../music/clickWordfalse.mp3`);
let soundWordfalse = () => {
    soundFalse.play();
    soundFalse.currentTime = 0;
}

letters[0].onclick = () => {    
    if(banner.innerHTML == "") {
        banner.innerHTML += letters[0].innerHTML;
        letters[0].style.display = "none";
        soundWord();
    }
}
     
letters[1].onclick = () => {
    if(banner.innerHTML == "Ն") {
        banner.innerHTML += letters[1].innerHTML;
        letters[1].style.display = "none";
        soundWord();
    } else {
        soundWordfalse();
    }
}
 
letters[2].onclick = () => {
    if(banner.innerHTML == "ՆԱ") {
        banner.innerHTML += letters[2].innerHTML;
        letters[2].style.display = "none";
        soundWord();
        lockBool = true; 
    } else {
        soundWordfalse();
    }
}

letters[3].onclick = () => {
    if(banner.innerHTML == "ՆԱՐ") {
        banner.innerHTML += letters[3].innerHTML;
        letters[3].style.display = "none";
        person.style.display = "block";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[4].onclick = () => {
    if(banner.innerHTML == "ՆԱՐԻ") {
        banner.innerHTML += letters[4].innerHTML;
        letters[4].style.display = "none";
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

letters[5].onclick = () => {
    if(banner.innerHTML == "ՆԱՐԻՆ") {
        banner.innerHTML += letters[5].innerHTML;
        letters[5].style.display = "none";
        next.style.left = `50%`;
        coin.innerHTML++;
        soundWord(); 
    } else {
        soundWordfalse();
    }
}

lock.onclick = () => {
    if(lockBool) {
        question.style = `opacity: 1; pointer-events: auto; bottom: 46%;`
    }
}
lock2.onclick = () => {
    if(lockBool) {
        question2.style = `opacity: 1; pointer-events: auto; bottom: 40%;`
    }
}


inp.oninput = () => {
    if(inp.value == 18) {
        inp.style.borderColor = `#080`;
        lock.style.bottom = `-150px`;
        lock.ontransitionend = () => {
            question.style.display = "none";
        }
    } else {
        inp.style = `border: 5px solid red`;
    }
}

inp2.oninput = () => {
    if(inp2.value == 7) {
        inp2.style.borderColor = `#080`;
        lock2.style.bottom = `-150px`;
        lock2.ontransitionend = () => {
            question2.style.display = "none";
        }
    } else {
        inp2.style = `border: 5px solid red`;
    }
}

person.onclick = () => {
    if(banner.innerHTML == "ՆԱՐԻ") {
        letters[4].style.display = "block";
        person.style.display = "none";
    }
}