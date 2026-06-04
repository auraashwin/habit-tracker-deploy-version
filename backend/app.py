from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import os
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, date


app = Flask(__name__)
CORS(app)

# ==========================
# DATABASE PATH (FIXED)
# ==========================
DB_PATH = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "habits.db"
)

print("DB Path:", DB_PATH)


# ==========================
# HELPER: DB CONNECTION
# ==========================
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


# ==========================
# GET ALL HABITS
# ==========================
@app.route("/api/habits/<int:user_id>", methods=["GET"])
def get_habits(user_id):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, user_id, name, icon, color, glow,
               streak, completedToday, last_completed_date
        FROM habits
        WHERE user_id = ?
    """, (user_id,))

    rows = cursor.fetchall()
    conn.close()

    habits = []

    for row in rows:
        completed_days = [False] * 7

        today_index = datetime.now().weekday()

        completed_today = (
            row["last_completed_date"] == str(date.today())
        )

        if completed_today:
            completed_days[today_index] = True

        habits.append({
            "id": row["id"],
            "name": row["name"],
            "icon": row["icon"],
            "color": row["color"],
            "glow": row["glow"],
            "streak": row["streak"],
            "completedToday": completed_today,
            "completedDays": completed_days
        })

    return jsonify(habits)
# ==========================
# ADD HABIT
# ==========================
@app.route("/api/habits", methods=["POST"])
def add_habit():
    data = request.json

    if not data:
        return {"error": "Invalid request"}, 400

    required_fields = ["id", "user_id", "name", "icon", "color", "glow"]
    for field in required_fields:
        if field not in data:
            return {"error": f"Missing field: {field}"}, 400

    conn = get_db()
    cursor = conn.cursor()

    try:
        cursor.execute("""
            INSERT INTO habits
            (id, user_id, name, icon, color, glow, streak, completedToday)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            data["id"],
            data["user_id"],
            data["name"],
            data["icon"],
            data["color"],
            data["glow"],
            0,
            0
        ))

        conn.commit()

        return {"success": True}

    except sqlite3.IntegrityError:
        return {"error": "Habit already exists"}, 400

    finally:
        conn.close()


# ==========================
# TOGGLE HABIT
# ==========================
@app.route("/api/habits/<habit_id>/toggle", methods=["PUT"])
def toggle_habit(habit_id):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT completedToday, streak
        FROM habits
        WHERE id = ?
    """, (habit_id,))

    row = cursor.fetchone()

    if not row:
        conn.close()
        return {"error": "Habit not found"}, 404

    completed = row["completedToday"]
    streak = row["streak"]

    if completed:
        cursor.execute("""
            UPDATE habits
            SET completedToday = 0,
                last_completed_date = NULL
            WHERE id = ?
        """, (habit_id,))
    else:
        cursor.execute("""
            UPDATE habits
            SET completedToday = 1,
                streak = ?,
                last_completed_date = ?
            WHERE id = ?
        """, (
            streak + 1,
            str(date.today()),
            habit_id
        ))

    conn.commit()
    conn.close()

    return {"success": True}


# ==========================
# DELETE HABIT
# ==========================
@app.route("/api/habits/<habit_id>", methods=["DELETE"])
def delete_habit(habit_id):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM habits
        WHERE id = ?
    """, (habit_id,))

    conn.commit()
    conn.close()

    return {"success": True}


# ==========================
# REGISTER USER (HASHED PASSWORD)
# ==========================
@app.route("/api/register", methods=["POST"])
def register():
    data = request.json

    if not data:
        return {"error": "Invalid request"}, 400

    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return {"error": "Missing fields"}, 400

    hashed_password = generate_password_hash(password)

    conn = get_db()
    cursor = conn.cursor()

    try:
        cursor.execute("""
            INSERT INTO users (username, email, password)
            VALUES (?, ?, ?)
        """, (username, email, hashed_password))

        conn.commit()

        return {
            "success": True,
            "message": "User registered successfully"
        }

    except sqlite3.IntegrityError as e:
        error = str(e)

        if "users.email" in error:
            message = "Email already exists"
        elif "users.username" in error:
            message = "Username already exists"
        else:
            message = error

        return {
            "success": False,
            "message": message
        }, 400

    finally:
        conn.close()


# ==========================
# LOGIN USER (SAFE PASSWORD CHECK)
# ==========================
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json

    if not data:
        return {"error": "Invalid request"}, 400

    email = data.get("email")
    password = data.get("password")

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, username, email, password
        FROM users
        WHERE email = ?
    """, (email,))

    user = cursor.fetchone()
    conn.close()

    if not user:
        return {"success": False, "message": "User not found"}, 401

    if check_password_hash(user["password"], password):
        return {
            "success": True,
            "user": {
                "id": user["id"],
                "name": user["username"],
                "email": user["email"]
            }
        }

    return {"success": False, "message": "Incorrect password"}, 401


# ==========================
# START SERVER
# ==========================
if __name__ == "__main__":
    app.run(debug=True)
