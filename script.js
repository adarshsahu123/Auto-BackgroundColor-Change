//Generate Random Color

const randomColor = function(){
    const hex = '123456789ABCDEF'
    let Color = '#'
    for(let i = 0; i<6;i++){
        Color += hex[Math.floor(Math.random()*16)]
    }
    return Color;
}

let intervalId;

const startChangingColor = function(){
    if(!intervalId){
        intervalId = setInterval(() => {
            document.body.style.backgroundColor = randomColor();
        },1000)
    }
};

const stopChangingColor = function(){
    clearInterval(intervalId);
    intervalId = null;
};
document.querySelector('#start').addEventListener('click',startChangingColor);
document.querySelector('#stop').addEventListener('click',stopChangingColor)