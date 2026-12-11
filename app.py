import random
from flask import Flask, jsonify, send_from_directory, request

app = Flask(__name__)

WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],  # Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8],  # Columns
    [0, 4, 8], [2, 4, 6]              # Diagonals
]

def choose_ai_move(board, ai_player):
    opponent = "X" if ai_player == "O" else "O"
    empty_spots = [i for i, spot in enumerate(board) if spot is None]

    if not empty_spots:
        return None

    # 1. Check if AI can win on this move
    for move in empty_spots:
        if is_winning_move(board, move, ai_player):
            return move

    # 2. Block the opponent if they are about to win
    for move in empty_spots:
        if is_winning_move(board, move, opponent):
            return move

    # 3. Take the center if free
    if 4 in empty_spots:
        return 4

    # 4. Take an available corner
    corners = [i for i in [0, 2, 6, 8] if i in empty_spots]
    if corners:
        return random.choice(corners)

    # 5. Otherwise pick any remaining spot
    return random.choice(empty_spots)


def is_winning_move(board, index, player):
    test_board = board.copy()
    test_board[index] = player
    return any(
        all(test_board[i] == player for i in line)
        for line in WIN_LINES
    )


@app.route("/")
def home():
    return send_from_directory('static', 'index.html')


@app.route("/api/move", methods=["POST"])
def api_move():
    data = request.get_json()
    board = data.get("board")
    player = data.get("player")

    # Basic validation
    if not isinstance(board, list) or len(board) != 9 or player not in ("X", "O"):
        return jsonify({"error": "Invalid board or player state"}), 400

    suggested_move = choose_ai_move(board, player)
    return jsonify({"move": suggested_move})


if __name__ == "__main__":
    app.run(debug=True)



@app.route("/")
def hello_world():
    return send_from_directory('static', 'index.html')
