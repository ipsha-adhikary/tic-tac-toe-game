let boxes= document.querySelectorAll(".box");
let resetBtn= document.querySelector("#resetBtn");
let newGameBtn= document.querySelector('#new-btn');
let msgContainer= document.querySelector(".msg-container");
let msg =document.querySelector("#msg");

//WINNING PATTERENS
let turn0= true;//player x //player 0
const winpattern= [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];


//reset game
const resetgame = ()=> {
    turn0 = true;
    count=0;
    EnableBoxes();
    msgContainer.classList.add("hide");

};

// draw condition
let count =0;
//adding event listners-> why?-> to happen something when clicking the indivisual box
boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        if(turn0 == true){
            //player0 
            box.innerText= '0';
            box.style.color = '#e08080'
            turn0= false;
        } else{
            //player x
            box.innerText= 'X';
            box.style.color = '#8d80e0'

            turn0= true;
        }
        //once u play ur turn we disable the box so that u can't give another turn in the same box
        box.disabled = true;
        //winner track and changes acc to it
        checkwinner();
        count++;
    })
});



//For disabling all the boxes after we find winner 
const disableBoxes= () =>{
    for(let box of boxes) {
        box.disabled = true;
    }
};

// Boxes will again be clickable when reset game
const EnableBoxes= () =>{
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = '';
    }
};

//Shows the winner
const showwinner = (winner) =>{
    msg.innerText= `congratulations,  winner is ${winner}`;
    msgContainer.classList.remove('hide');
    disableBoxes();

};



//CHECKS WINNER CONDITION
const checkwinner = () =>{
    for( let pattern of winpattern){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val ==pos2val && pos2val == pos3val){
                showwinner(pos1val);
            }
        }
    }
    if(count == 8){
        msg.innerText= "It's A Draw!  🤝";
        msgContainer.classList.remove('hide');
        disableBoxes();
    }
};


newGameBtn.addEventListener('click' , resetgame);
resetBtn.addEventListener('click' , resetgame);





