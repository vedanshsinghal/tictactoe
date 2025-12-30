let board=["","","","","","","","",""]

function result(board,botMark){
    const winBoards=[[0,1,2], [3,4,5], [6,7,8],
                [0,3,6], [1,4,7], [2,5,8],
                [0,4,8], [2,4,6]]
    for (const line of winBoards){
        const [a,b,c]=line
        if (board[a] && board[a]===board[b] && board[a]===board[c]){
            return board[a]===botMark? +1:-1
        }}
    
    if (board.every(i=>i!=="")){
        return 0 // DRAW
    }
    return null // NO RESULT
    }

function minimax(board,botMark,playerMark,maximise){
    const res=result(board,botMark)
    if (res!==null){
        return res
    }
    const mark=maximise? botMark:playerMark;
    let score=maximise===true? -Infinity:Infinity
    for (let i=0 ;i<board.length ;i++){
        if (board[i]!==""){
            continue
        }
        board[i]=mark
        const newScore=minimax(board,botMark,playerMark,!maximise)
        if (maximise){
            score=Math.max(score,newScore)}
        else{
            score=Math.min(score,newScore)
        }
        board[i]=""
    }
    return score    
}

function move(board,botMark,playerMark){
    bestMove=null
    bestScore=-Infinity
    for (let i=0; i<board.length ;i++){
        if (board[i]!==""){
            continue
        }
        newBoard=[...board]
        newBoard[i]=botMark
        score=minimax(newBoard,botMark,playerMark,false) //as it will be players turn in minimax when calculating as the bot played this move
        if (score>bestScore){
            bestScore=score
            bestMove=i
        }
    }
    if (bestMove!==null){  // when board is full
        return bestMove}
}