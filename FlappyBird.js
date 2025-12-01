const gameData = Object.freeze({
    game: document.querySelector('.game'),
    bird: document.querySelector('.game .bird'),
    pipe: document.querySelectorAll('.game .pipe'),
    gameOver: document.querySelector('.gameOver'),
    topPipe: document.querySelectorAll('.game .pipe.top'),
    enemy: document.querySelector('.game .enemy'),
    recordTimeElem: document.querySelector('.menu h3:first-of-type'),
    recordPointElem: document.querySelector('.menu h3:last-of-type'),
    jump: new Audio('../Games/music/40.\ Jump.flac'),
    lost: new Audio('../Games/music/lost.mp3.mp3'),
    MarioGame: new Audio('../Games/music/MarioGame.flac'),
    menu: document.querySelector('.menu'),

    chords: Object.seal({          
        birdY: document.querySelector('.game .bird').offsetTop,
        rot: 0, 
        time: 0,
        point: 0,
        nightBool: true, 
    }),
});

let recordTime = localStorage.getItem('flappyBirdTime') || 0;
let recordPoint = localStorage.getItem('flappyBirdPoint') || 0;
gameData.recordPointElem.innerText = 'Record Point ' + recordPoint;
gameData.recordTimeElem.innerText = 'Record Time ' + recordTime;

gameData.jump.volume = 0.2;
play.onclick = () => {
    gameData.pipe.forEach(item => {
        item.style.height = Math.random() * (23 - 25) + 25 + '%';
    })
    
    const down = setInterval(() => {
        gameData.chords.birdY += 20;
        if(gameData.chords.rot < 40) {
            gameData.chords.rot += 5;
        }
        gameData.bird.style.top = gameData.chords.birdY + `px`;
        gameData.bird.style.rotate = gameData.chords.rot + `deg`;
    
    }, 50);
    
    const gameOver = () => {
        clearInterval(down);
        clearInterval(drawGame);
        clearInterval(setTime);
        gameData.game.style.animationPlayState = 'paused';
        gameData.MarioGame.pause();
        gameData.game.onmousedown = null;
        gameData.bird.style.rotate = '180deg';
        gameData.lost.play();   
        
        gameData.pipe.forEach(item => {
            item.style.animationPlayState = 'paused';
            gameData.bird.style.top = innerHeight - 130 + 'px';
        });
    
        setTimeout(() => {
            location.reload()  // tarmacnum e ejy 3 vayrkyan heto
        }, 4000)
    
        gameData.gameOver.style = `top: 40%; opacity: 1;`;
    }
    
    const drawGame = setInterval(() => {
        if(gameData.bird.offsetTop + gameData.bird.offsetHeight > innerHeight) {    
            gameOver();
        }
    
        gameData.pipe.forEach(item => {
            if(item.offsetLeft <= 0) {
                item.style.height = Math.random() * (33 - 15) + 21 + '%';
            }
    
            if(item.className.includes('top')) {
                if(gameData.bird.offsetLeft + gameData.bird.offsetWidth >= item.offsetLeft && gameData.bird.offsetTop <= item.offsetTop + item.offsetHeight && gameData.bird.offsetLeft <= item.offsetLeft + item.offsetWidth) {
                    gameOver();  
                } 
            } else if(gameData.bird.offsetLeft + gameData.bird.offsetWidth >= item.offsetLeft && gameData.bird.offsetTop + gameData.bird.offsetHeight >= item.offsetTop && gameData.bird.offsetLeft <= item.offsetLeft  + item.offsetWidth) {
                gameOver();
            }
        });

        if(gameData.bird.offsetLeft > gameData.topPipe[gameData.chords.point % gameData.topPipe.length].offsetLeft + gameData.topPipe[gameData.chords.point % gameData.topPipe.length].offsetWidth) {
            gameData.chords.point++;
            point.innerText = 'Point ' + gameData.chords.point;
            if(gameData.chords.point > recordPoint) {
                localStorage.setItem('flappyBirdPoint', gameData.chords.point)
            }
        }
    
        if(gameData.enemy.offsetLeft < 0) {
            gameData.enemy.style.top = Math.random() * (innerHeight - 90 - gameData.enemy.offsetHeight) + 'px';
        }
    
        if(gameData.bird.offsetLeft + gameData.bird.offsetWidth >= gameData.enemy.offsetLeft && gameData.bird.offsetLeft <= gameData.enemy.offsetLeft + gameData.enemy.offsetWidth && gameData.bird.offsetTop + gameData.bird.offsetHeight >= gameData.enemy.offsetTop && gameData.bird.offsetTop <= gameData.enemy.offsetTop + gameData.enemy.offsetHeight) {
            gameOver();
        }
    
    }, 1);
    
    const up = x => {
        gameData.chords.birdY -= x;
        gameData.chords.rot = -40;    
        gameData.bird.style.top = gameData.chords.birdY + `px`;
        gameData.bird.style.rotate = gameData.chords.rot + 'deg';
    
        gameData.jump.currentTime = 0;
        gameData.jump.play();
    }
    gameData.game.onmousedown = e => {
        if(e.button == 0) {
            up(170);
        } else if(e.button == 2) {
            up(150);
        }
    } 

    document.onkeydown = e => {
        if(e.key == 'ArrowUp') {
            up(170);
        } else if(e.key == ' ') {
            up(170);
        }
    }
    
    let setTime = setInterval(() => {
        gameData.chords.time++;
        time.innerText = 'Time ' + gameData.chords.time;
        if(gameData.chords.time > recordTime) {
            localStorage.setItem('flappyBirdTime', gameData.chords.time);
        }

        if(gameData.chords.time % 7 == 0) {
            if(gameData.chords.nightBool) {
                gameData.game.className = 'game night';
            } else {
                gameData.game.className = 'game';
            }
            gameData.chords.nightBool = !gameData.chords.nightBool;
        }
    }, 1000)

    gameData.menu.style.clipPath = 'circle(0 at 50% 100%)';
    gameData.MarioGame.play();
    gameData.MarioGame.onended = gameData.MarioGame.play();
    gameData.pipe.forEach(item => {
        item.style.animation = 'pipe 5s linear infinite';
    })
    gameData.enemy.style.animation = 'pipe 4s linear infinite';
    gameData.pipe[2].style.animationDelay = '1s';
    gameData.pipe[3].style.animationDelay = '1s';
    gameData.pipe[4].style.animationDelay = '1s';
    gameData.pipe[5].style.animationDelay = '1s';
}