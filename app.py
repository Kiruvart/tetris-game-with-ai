# Simple Tetris Game Backend with Flask

from flask import Flask, render_template, request, jsonify
import sqlite3
import os
from datetime import datetime

app = Flask(__name__)

# Database setup
DATABASE = 'tetris_scores.db'

def get_db_connection():
    """Create database connection"""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize database with scores table"""
    conn = get_db_connection()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS scores (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            player_name TEXT NOT NULL,
            score INTEGER NOT NULL,
            lines INTEGER NOT NULL,
            level INTEGER NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

# Initialize database on startup
init_db()

@app.route('/')
def index():
    """Main game page"""
    return render_template('index.html')

@app.route('/api/scores', methods=['GET'])
def get_scores():
    """Get top 10 high scores"""
    conn = get_db_connection()
    scores = conn.execute(
        'SELECT player_name, score, lines, level, created_at FROM scores ORDER BY score DESC LIMIT 10'
    ).fetchall()
    conn.close()
    
    return jsonify([dict(row) for row in scores])

@app.route('/api/scores', methods=['POST'])
def save_score():
    """Save a new score"""
    data = request.json
    player_name = data.get('player_name', 'Anonymous')
    score = data.get('score', 0)
    lines = data.get('lines', 0)
    level = data.get('level', 1)
    
    conn = get_db_connection()
    conn.execute(
        'INSERT INTO scores (player_name, score, lines, level) VALUES (?, ?, ?, ?)',
        (player_name, score, lines, level)
    )
    conn.commit()
    conn.close()
    
    return jsonify({'success': True, 'message': 'Score saved successfully!'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)

