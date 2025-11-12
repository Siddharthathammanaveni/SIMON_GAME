let h2 = document.querySelector("h2");
let started=0;
let level =0;
let colors = ["red","yellow","green","orange"];

let game =[];
let user =[];


document.addEventListener("keypress",function(){
    if(started==0)
    {
    h2.innerText=`Game Started... Level ${level}`;
    started ++;
    levelup();
    }
})

function levelup(){ 
    level++
    h2.innerText=`Level ${level}`
    let randomindex = Math.floor(Math.random()*4);
    let randomcolor = colors[randomindex];
    let ranbtn = document.querySelector(`.${randomcolor}`);
    flash(ranbtn);

    
    game.push(randomcolor);
    console.log(game);
    console.log(user);
    pressbutton()
}

function flash(btn){
    btn.classList.add("flash")
    setTimeout(function(){
        btn.classList.remove("flash")
    },100)
}

let colorbtns = document.querySelectorAll(".btn");

function pressbutton(){
    console.log(this);
}
for(i of colorbtns){
        i.addEventListener("click",pressbutton);
}