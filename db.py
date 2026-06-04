import sqlite3

conn = sqlite3.connect("habits.db")
cursor = conn.cursor()

cursor.execute("""ALTER TABLE habits
ADD COLUMN user_id INTEGER;
""")

conn.commit()
conn.close()

print("Habits table created!")