console.log("DOM.js loaded");

const xbtn=document.querySelector(".X")
const obtn=document.querySelector(".O")
const playbtn=document.querySelector(".play")
const boardEl=document.querySelector(".container")
const choose=document.querySelector(".choose")
const cells=document.querySelectorAll(".cell")
const resEl=document.querySelector(".res")


let playerMark=null
let botMark=null

function selectMark(mark){
    playerMark=mark
    botMark=playerMark==="X"? "O":"X"

    xbtn.classList.remove("selected")
    obtn.classList.remove("selected")

    if (mark==="X"){
        xbtn.classList.add("selected")
    }
    else{
        obtn.classList.add("selected")
    }
}

function startGame(){
    if (!playerMark) {
        alert("Choose X or O first!");
        return;
    }

    board=["","","","","","","","",""]

    cells.forEach(cell => {
        cell.textContent=""
    });

    resEl.style.display="none"

    choose.style.display = "none"
    showBoard()

    if (playerMark==="X"){
        playerTurn=true
        botTurn=false
    }
    else{
        playerTurn=false
        botTurn=true
        botMove()
    }
    
    
}

function showBoard(){
    boardEl.style.display="flex"
}


xbtn.addEventListener("click",()=>selectMark("X"))
obtn.addEventListener("click",()=>selectMark("O"))
playbtn.addEventListener("click",()=>startGame())


cells.forEach(cell=>cell.addEventListener("click",clicked))

function check(board){
    const res=result(board,botMark)
    if (res!==null){
            const checkTable={"0":"Draw", "1": "You Lose", "-1": "You Win"}
            resEl.textContent=checkTable[res]
            resEl.style.display="block"
            playerTurn=false
            botTurn=false
        }}

function clicked(e){
    if (!playerTurn){
        return
    }
    const cell=e.target
    const index=Number(cell.dataset.index)

    if (board[index]!==""){
        return
    }
    board[index]=playerMark
    cell.textContent=playerMark

    playerTurn=false
    botTurn=true
    check(board)
    botMove()
}

function botMove(){
    if (botTurn){
        let index=move(board,botMark,playerMark)
        cells[index].textContent=botMark
        board[index]=botMark
        botTurn=false
        playerTurn=true
        check(board)
        
        

}}

const again=document.querySelector(".again")
again.addEventListener("click",()=>{
    choose.style.display = "flex"
    boardEl.style.display="none"

})