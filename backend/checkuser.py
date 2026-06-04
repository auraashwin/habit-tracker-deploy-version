import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "habits.db")

conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

cursor.execute("SELECT * FROM users")

rows = cursor.fetchall()

print("=== USERS IN DATABASE ===")

for row in rows:
    print(row)

conn.close()