const WebSocket = require("ws");


const server = new WebSocket.Server({
 host: "0.0.0.0",
 port: 8080
});

var games = []; 
var chatHistory

server.on("connection", (socket) => {
 console.log("Device connected!");


 socket.on("message", (message) => {
  const jsonMsg = JSON.parse(message);

  if (jsonMsg.type === "host")
  {
    games.push({
      hostName: jsonMsg.hostName,
      game: jsonMsg.game,
      rounds: jsonMsg.rounds,
      results: [],
      players: [jsonMsg.hostName],
      wins: {
        [jsonMsg.hostName]: 0
      },
      currentRoundNumber: 1,

      ticTacToe: {
        board: ["", "", "", "", "", "", "", "", ""],
        turn: "X",
        playerX: jsonMsg.hostName,
        playerO: ""
      }
    })

    socket.gameHostName = jsonMsg.hostName;

    console.log(games);
  }

  if (jsonMsg.type === "join")
  {
    games.forEach((game) => {
      if (game.hostName === jsonMsg.hostName)
      {
        game.players.push(jsonMsg.playerName)
        game.wins[jsonMsg.playerName] = 0;

        socket.send(JSON.stringify(game));

        socket.gameHostName = game.hostName;

        console.log(game);

        if (game.game === "Tic Tac Toe")
        {
          game.ticTacToe.playerO = jsonMsg.playerName;
        }
      }
    })
  }

  if (jsonMsg.type === "startGame")
  {
    games.forEach((game) => {
      if (game.hostName === jsonMsg.hostName)
      {
        server.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            console.log('Starting game: ', game);
            client.send(JSON.stringify(game));
          }
        });
      }
    })
  }

  if (jsonMsg.type === "wordGameResults") {
  const game = games.find(g => g.hostName === jsonMsg.hostName);

  if (!game) {
    console.log("Game not found!");
    return;
  }

  game.results.push({
    playerName: jsonMsg.playerName,
    guesses: jsonMsg.guesses,
    time: jsonMsg.time
  });

  console.log("Word game results:", game);

  if (game.results.length === game.players.length * game.currentRoundNumber) {

    const roundResults = game.results.slice(-game.players.length);

    if (roundResults.length === 2) {
      const player1 = roundResults[0];
      const player2 = roundResults[1];

      if (player1.guesses < player2.guesses) {
        game.wins[player1.playerName]++;
      }
      else if (player2.guesses < player1.guesses) {
        game.wins[player2.playerName]++;
      }
      else if (player1.time < player2.time) {
        game.wins[player1.playerName]++;
      }
      else if (player2.time < player1.time) {
        game.wins[player2.playerName]++;
      }
    }

    game.currentRoundNumber++;

    server.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(game));
      }
    });

    console.log("Round completed:", game);
  }
}

  if (jsonMsg.type === "ticTacToeResults")
  {
    games.forEach((game) => {
      if (game.hostName.equals(jsonMsg.hostName))
      {
        game.results.append({
          playerName: [ 
            jsonMsg.playerName1,
            jsonMsg.playerName2
          ],
          playerSymbols: [
            jsonMsg.playerSymbol1,
            jsonMsg.playerSymbol2
          ],
          boardSetup: jsonMsg.boardSetup,
          winner: null
        })
      }
    })
  }

  if (jsonMsg.type === "ticTacToeConnect")
  {
    const game = game.find(
      g => g.hostName === jsonMsg.hostName && g.game === "Tic Tac Toe"
    );

    socket.gameHostName = game.hostName;

    socket.send(JSON.stringify({
      type: "ticTacToeUpdate",
      ticTacToe: game.ticTacToe
    }))
  }
  
  if (jsonMsg.type === "ticTacToeMove") 
  {
    const game = games.find(
      g => g.hostName === jsonMsg.hostName && g.game === "TicTacToe"
    );

    if (game.ticTacToe.wins[0] == 0 && game.tiTacToe.wins[1] == 0)
      return;

    if (game.ticTacToe.board[Number(jsonMsg.index)] !== "")
      return;

    var symbol;

    if (jsonMsg.playerName === game.players[0])
      symbol = "X";
    else if (jsonMsg.playerName === game.players[1])
      symbol = "O";
    
    if (symbol !== game.ticTacToe.turn)
      return;

    if(checkBoardForWin(game.ticTacToe.board))
    {
      game.wins[(symbol == "X" ? 0 : 1)] = 1;
    }
    else if (ticTacToe.board.every(square => square != ""))
    {
      game.wins[0] = 0.5;
      game.wins[1] = 0.5;
    }
    else
    {
      game.ticTacToe.turn = symbol === "X" ? "O" : "X";
    }

    ticTacToeMoveHandler(game);
  }
});
});

ticTacToeMoveHandler(game) 
{
  server.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN && client.gameHostName === game.hostName) //Can attach own info to client objects---thats what .gameHostName is (see: Mozilla Web Doc on Websockets in citations)
    {
      client.send(JSON.stringify({
        type: "ticTacToeUpdate",
        ticTacToe: game.ticTacToe
      }))
    }
  })
}

const checkBoardForWin = (boardSetup) => {
  for (let i = 0; i < 3; i++) {
    if (boardSetup[i][0] !== "" && boardSetup[i][0] === boardSetup[i][1] && boardSetup[i][1] === boardSetup[i][2]) {
      return boardSetup[i][0];
    }
  }

  for (let j = 0; j < 3; j++) {
    if (boardSetup[0][j] !== "" && boardSetup[0][j] === boardSetup[1][j] && boardSetup[1][j] === boardSetup[2][j]) {
      return boardSetup[0][j];
    }
  }

  if (boardSetup[0][0] !== "" && boardSetup[0][0] === boardSetup[1][1] && boardSetup[1][1] === boardSetup[2][2]) {
    return boardSetup[0][0];
  }
  if (boardSetup[0][2] !== "" && boardSetup[0][2] === boardSetup[1][1] && boardSetup[1][1] === boardSetup[2][0]) {
    return boardSetup[0][2];
  }

  return null; // No winner
}


console.log("WebSocket server running on port 8080");
