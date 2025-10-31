
const msg=document.querySelector("h6");

let user_score=0;
let comp_score=0;

const u_score=document.querySelector("#u_score");
const c_score=document.querySelector("#c_score");


const compchoice=()=>{
    let list=["rock","paper","scissors"];
    let rnd=Math.floor(Math.random()*3);
    return list[rnd];
}

const draw=()=>{
    msg.innerText="Game  was draw! Play Again";
    msg.style.backgroundColor="black";
    msg.style.color="white";
}


const showWinner=(userwin, userchoice, cmpchoice)=>{
    if(userwin){
        msg.innerText=`Your ${userchoice} beats ${cmpchoice}`;
        msg.style.backgroundColor="green";
        msg.style.color="white";
        u_score.innerText=++user_score;
    }
    else{
        msg.innerText=`${cmpchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";
        msg.style.color="white";
        c_score.innerText=++comp_score;
    }
}

const playgame=(userchoice)=>{
    const cmpchoice=compchoice();

    if(cmpchoice===userchoice){
        draw();
    }
    else{
        let userwin=true;
        if(userchoice==="rock"){
            userwin=cmpchoice==="paper"?false:true;
        }
        else if(userchoice==="paper"){
            userwin=cmpchoice==="scissors"?false:true;
        }
        else{
            userwin=cmpchoice==="rock"?false:true;
        }
        showWinner(userwin,userchoice,cmpchoice);
    }
    
}


let choices=document.querySelectorAll(".choice");

choices.forEach((choice)=>{
    let  userchoice=choice.getAttribute("id");
    choice.addEventListener("click", ()=>{
        console.log(userchoice);
        playgame(userchoice);
    })
})
