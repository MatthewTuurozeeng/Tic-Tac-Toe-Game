// gameboard module
const game_board = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const get_board = () => [...board];

  const reset_board = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  const set_cell = (index, marker) => {
    if (board[index] === "") {
      board[index] = marker;
      return true;
    }
    return false;
  };

  const get_cell = (index) => board[index];

  return { get_board, set_cell, get_cell, reset_board };
})();

// player factory
const player = (name, marker) => {
  return { name, marker };
};

// Game Controller Module
const game_controller = (() => {
  let player1;
  let player2;
  let current_player;
  let game_over = false;

  const start_game = (name1, name2) => {
    player1 = player(name1 || "Player 1", "X");
    player2 = player(name2 || "Player 2", "O");
    current_player = player1;
    game_over = false;
    game_board.reset_board();
    DisplayController.renderBoard();
    DisplayController.setStatus(`${current_player.name}'s turn`);
  };

  const play_round = (index) => {
    if (game_over) return;

    const success = game_board.set_cell(index, current_player.marker);
    if (!success) return;

    DisplayController.renderBoard();

    if (checkWin(current_player.marker)) {
      DisplayController.setStatus(`${current_player.name} wins!`);
      game_over = true;
      return;
    }

    if (check_tie()) {
      DisplayController.setStatus("It's a tie!");
      game_over = true;
      return;
    }

    switch_player();
    DisplayController.setStatus(`${current_player.name}'s turn`);
  };

  const switch_player = () => {
    current_player = current_player === player1 ? player2 : player1;
  };

  const checkWin = (marker) => {
    const b = game_board.get_board();
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    return winPatterns.some(pattern =>
      pattern.every(index => b[index] === marker)
    );
  };

  const check_tie = () => {
    return game_board.get_board().every(cell => cell !== "");
  };

  const restart_game = () => {
    start_game(player1.name, player2.name);
  };

  return { start_game, play_round, restart_game };
})();

// display controller module
const DisplayController = (() => {
  const board_element = document.getElementById("gameboard");
  const status_element = document.getElementById("status");

  const renderBoard = () => {
    board_element.innerHTML = "";
    const board = game_board.get_board();

    board.forEach((cell, index) => {
      const cell_element = document.createElement("div");
      cell_element.classList.add("cell");
      cell_element.textContent = cell;
      if (cell) {
        cell_element.classList.add(cell);
      }
      cell_element.addEventListener("click", () => game_controller.play_round(index));
      board_element.appendChild(cell_element);
    });
  };

  const setStatus = (message) => {
    status_element.textContent = message;
  };

  return { renderBoard, setStatus };
})();

// DOM Events
document.getElementById("startBtn").addEventListener("click", () => {
  const p1 = document.getElementById("player1Name").value;
  const p2 = document.getElementById("player2Name").value;
  game_controller.start_game(p1, p2);
});

document.getElementById("restartBtn").addEventListener("click", () => {
  game_controller.restart_game();
});
