from pathlib import Path
import sqlite3


def build_database(db_path: Path) -> None:
    if db_path.exists():
        db_path.unlink()

    conn = sqlite3.connect(db_path)
    conn.execute("PRAGMA foreign_keys = ON;")
    cur = conn.cursor()

    cur.executescript(
        """
        CREATE TABLE schools (
            school_id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            city TEXT NOT NULL,
            address TEXT NOT NULL,
            phone TEXT,
            email TEXT,
            founded_year INTEGER
        );

        CREATE TABLE departments (
            department_id INTEGER PRIMARY KEY,
            name TEXT NOT NULL UNIQUE
        );

        CREATE TABLE rooms (
            room_id INTEGER PRIMARY KEY,
            room_name TEXT NOT NULL UNIQUE,
            building TEXT NOT NULL,
            capacity INTEGER NOT NULL
        );

        CREATE TABLE subjects (
            subject_id INTEGER PRIMARY KEY,
            subject_name TEXT NOT NULL UNIQUE,
            credits INTEGER NOT NULL,
            department_id INTEGER NOT NULL,
            FOREIGN KEY (department_id) REFERENCES departments(department_id)
        );

        CREATE TABLE people (
            person_id INTEGER PRIMARY KEY,
            full_name TEXT NOT NULL,
            role TEXT NOT NULL,
            birth_date TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            phone TEXT,
            city TEXT
        );

        CREATE TABLE staff (
            staff_id INTEGER PRIMARY KEY,
            person_id INTEGER NOT NULL UNIQUE,
            department_id INTEGER NOT NULL,
            title TEXT NOT NULL,
            hire_date TEXT NOT NULL,
            office TEXT NOT NULL,
            employment_type TEXT NOT NULL,
            FOREIGN KEY (person_id) REFERENCES people(person_id),
            FOREIGN KEY (department_id) REFERENCES departments(department_id)
        );

        CREATE TABLE classes (
            class_id INTEGER PRIMARY KEY,
            class_code TEXT NOT NULL UNIQUE,
            program TEXT NOT NULL,
            year INTEGER NOT NULL,
            mentor_staff_id INTEGER NOT NULL,
            room_id INTEGER NOT NULL,
            FOREIGN KEY (mentor_staff_id) REFERENCES staff(staff_id),
            FOREIGN KEY (room_id) REFERENCES rooms(room_id)
        );

        CREATE TABLE students (
            student_id INTEGER PRIMARY KEY,
            person_id INTEGER NOT NULL UNIQUE,
            class_id INTEGER NOT NULL,
            start_year INTEGER NOT NULL,
            status TEXT NOT NULL,
            mentor_note TEXT,
            FOREIGN KEY (person_id) REFERENCES people(person_id),
            FOREIGN KEY (class_id) REFERENCES classes(class_id)
        );

        CREATE TABLE grades (
            grade_id INTEGER PRIMARY KEY,
            student_id INTEGER NOT NULL,
            subject_id INTEGER NOT NULL,
            term TEXT NOT NULL,
            grade TEXT NOT NULL,
            teacher_comment TEXT,
            FOREIGN KEY (student_id) REFERENCES students(student_id),
            FOREIGN KEY (subject_id) REFERENCES subjects(subject_id)
        );

        CREATE TABLE attendance (
            attendance_id INTEGER PRIMARY KEY,
            student_id INTEGER NOT NULL,
            lesson_date TEXT NOT NULL,
            subject_id INTEGER NOT NULL,
            status TEXT NOT NULL,
            minutes_late INTEGER NOT NULL DEFAULT 0,
            note TEXT,
            FOREIGN KEY (student_id) REFERENCES students(student_id),
            FOREIGN KEY (subject_id) REFERENCES subjects(subject_id)
        );

        CREATE TABLE clubs (
            club_id INTEGER PRIMARY KEY,
            club_name TEXT NOT NULL UNIQUE,
            topic TEXT NOT NULL,
            meeting_day TEXT NOT NULL,
            room_id INTEGER NOT NULL,
            adviser_staff_id INTEGER NOT NULL,
            FOREIGN KEY (room_id) REFERENCES rooms(room_id),
            FOREIGN KEY (adviser_staff_id) REFERENCES staff(staff_id)
        );
        """
    )

    cur.execute(
        "INSERT INTO schools VALUES (?, ?, ?, ?, ?, ?, ?)",
        (1, "Lindbacka gymnasium", "Malm\u00f6", "Skolgatan 12", "040-123 45", "info@lindbacka.se", 1968),
    )

    cur.executemany(
        "INSERT INTO departments VALUES (?, ?)",
        [
            (1, "Naturvetenskap"),
            (2, "Samh\u00e4llsvetenskap"),
            (3, "Spr\u00e5k"),
            (4, "Administration"),
            (5, "Idrott och h\u00e4lsa"),
        ],
    )

    cur.executemany(
        "INSERT INTO rooms VALUES (?, ?, ?, ?)",
        [
            (1, "A101", "Hus A", 28),
            (2, "A102", "Hus A", 24),
            (3, "B201", "Hus B", 32),
            (4, "B202", "Hus B", 30),
            (5, "C301", "Hus C", 18),
            (6, "Idrottshallen", "Hus E", 60),
        ],
    )

    cur.executemany(
        "INSERT INTO subjects VALUES (?, ?, ?, ?)",
        [
            (1, "Matematik 1c", 100, 1),
            (2, "Programmering 1", 100, 1),
            (3, "Samh\u00e4llskunskap 1b", 100, 2),
            (4, "Historia 1b", 100, 2),
            (5, "Engelska 6", 100, 3),
            (6, "Svenska 3", 100, 3),
            (7, "Idrott och h\u00e4lsa 1", 100, 5),
            (8, "Webbutveckling 1", 100, 1),
        ],
    )

    people = [
        (1, "Anna Berg", "personal", "1981-03-14", "anna.berg@lindbacka.se", "070-100 20 30", "Malm\u00f6"),
        (2, "Johan Nilsson", "personal", "1979-11-02", "johan.nilsson@lindbacka.se", "070-100 20 31", "Lund"),
        (3, "Sara Holm", "personal", "1987-06-25", "sara.holm@lindbacka.se", "070-100 20 32", "Malm\u00f6"),
        (4, "Maja Ek", "personal", "1990-09-18", "maja.ek@lindbacka.se", "070-100 20 34", "Lomma"),
        (5, "Emil Sj\u00f6berg", "personal", "1983-12-04", "emil.sjoberg@lindbacka.se", "070-100 20 35", "Malm\u00f6"),
        (6, "Fatima Hassan", "personal", "1988-05-22", "fatima.hassan@lindbacka.se", "070-100 20 36", "Malm\u00f6"),
    ]

    students = [
        (7, "Alice Nord", "elev", "2007-01-03", "alice.nord@elev.lindbacka.se", "073-200 01 01", "Malm\u00f6"),
        (8, "Ben Karlsson", "elev", "2007-02-05", "ben.karlsson@elev.lindbacka.se", "073-200 02 02", "Malm\u00f6"),
        (9, "Clara Ros", "elev", "2007-03-07", "clara.ros@elev.lindbacka.se", "073-200 03 03", "Malm\u00f6"),
        (10, "David Bergstr\u00f6m", "elev", "2007-04-09", "david.bergstrom@elev.lindbacka.se", "073-200 04 04", "Malm\u00f6"),
        (11, "Ellen Lind", "elev", "2007-05-11", "ellen.lind@elev.lindbacka.se", "073-200 05 05", "Malm\u00f6"),
        (12, "Frida W\u00e5g", "elev", "2007-06-13", "frida.wag@elev.lindbacka.se", "073-200 06 06", "Malm\u00f6"),
        (13, "Gustav H\u00e4gg", "elev", "2007-07-15", "gustav.hagg@elev.lindbacka.se", "073-200 07 07", "Malm\u00f6"),
        (14, "Hedda Bj\u00f6rk", "elev", "2007-08-17", "hedda.bjork@elev.lindbacka.se", "073-200 08 08", "Malm\u00f6"),
        (15, "Isak N\u00e4slund", "elev", "2007-09-19", "isak.naslund@elev.lindbacka.se", "073-200 09 09", "Malm\u00f6"),
        (16, "Julia \u00c5kesson", "elev", "2007-10-21", "julia.akesson@elev.lindbacka.se", "073-200 10 10", "Malm\u00f6"),
    ]

    cur.executemany("INSERT INTO people VALUES (?, ?, ?, ?, ?, ?, ?)", people + students)

    cur.executemany(
        "INSERT INTO staff VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
            (1, 1, 4, "Rektor", "2015-08-10", "R1", "Tillsvidare"),
            (2, 2, 1, "L\u00e4rare i matematik", "2017-01-15", "A12", "Tillsvidare"),
            (3, 3, 2, "L\u00e4rare i samh\u00e4llskunskap", "2018-03-01", "B15", "Tillsvidare"),
            (4, 4, 1, "L\u00e4rare i programmering", "2020-01-20", "A21", "Tillsvidare"),
            (5, 5, 5, "Idrottsl\u00e4rare", "2016-09-01", "E03", "Tillsvidare"),
            (6, 6, 3, "L\u00e4rare i svenska", "2014-11-03", "C11", "Tillsvidare"),
        ],
    )

    cur.executemany(
        "INSERT INTO classes VALUES (?, ?, ?, ?, ?, ?)",
        [
            (1, "SA24A", "Samh\u00e4llsvetenskap", 1, 3, 3),
            (2, "NA24A", "Naturvetenskap", 1, 2, 1),
            (3, "TE24A", "Teknik", 1, 4, 2),
        ],
    )

    cur.executemany(
        "INSERT INTO students VALUES (?, ?, ?, ?, ?, ?)",
        [
            (1, 7, 1, 2024, "Aktiv", "Beh\u00f6ver tydlig planering"),
            (2, 8, 1, 2024, "Aktiv", "Visar god utveckling"),
            (3, 9, 2, 2024, "Aktiv", "H\u00f6g n\u00e4rvaro"),
            (4, 10, 2, 2024, "Aktiv", "Beh\u00f6ver st\u00f6d i matte"),
            (5, 11, 3, 2024, "Aktiv", "Stark i programmering"),
            (6, 12, 3, 2024, "Aktiv", "Bra samarbetsf\u00f6rm\u00e5ga"),
            (7, 13, 1, 2024, "Aktiv", "Jobbar sj\u00e4lvst\u00e4ndigt"),
            (8, 14, 2, 2024, "Aktiv", "Beh\u00f6ver st\u00f6d i skrivande"),
            (9, 15, 3, 2024, "Aktiv", "Tar ansvar i grupp"),
            (10, 16, 1, 2024, "Aktiv", "Har \u00f6kat n\u00e4rvaro"),
        ],
    )

    cur.executemany(
        "INSERT INTO grades VALUES (?, ?, ?, ?, ?, ?)",
        [
            (1, 1, 1, "H\u00f6st 2025", "C", "J\u00e4mn och stabil insats"),
            (2, 2, 3, "H\u00f6st 2025", "B", "Visar god analysf\u00f6rm\u00e5ga"),
            (3, 3, 5, "H\u00f6st 2025", "A", "Mycket god muntlig f\u00f6rm\u00e5ga"),
            (4, 4, 1, "H\u00f6st 2025", "E", "Beh\u00f6ver mer m\u00e4ngdtr\u00e4ning"),
            (5, 5, 8, "H\u00f6st 2025", "B", "Bra struktur i kod"),
            (6, 6, 6, "H\u00f6st 2025", "C", "Utvecklar skrivandet"),
            (7, 7, 4, "H\u00f6st 2025", "C", "Bra faktakunskaper"),
            (8, 8, 6, "H\u00f6st 2025", "D", "Beh\u00f6ver fler inl\u00e4mningar"),
            (9, 9, 2, "H\u00f6st 2025", "B", "Visar intresse f\u00f6r probleml\u00f6sning"),
            (10, 10, 7, "H\u00f6st 2025", "C", "Aktiv i idrottsmoment"),
        ],
    )

    cur.executemany(
        "INSERT INTO attendance VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
            (1, 1, "2026-02-03", 1, "N\u00e4rvaro", 0, None),
            (2, 2, "2026-02-03", 3, "N\u00e4rvaro", 0, None),
            (3, 3, "2026-02-03", 5, "Sen", 12, "Fastnade i bussk\u00f6"),
            (4, 4, "2026-02-03", 1, "Fr\u00e5nvaro", 0, "Sjukfr\u00e5nvaro"),
            (5, 5, "2026-02-04", 8, "N\u00e4rvaro", 0, None),
            (6, 6, "2026-02-04", 6, "N\u00e4rvaro", 0, None),
            (7, 7, "2026-02-04", 4, "Sen", 5, "Kom efter tandl\u00e4kare"),
            (8, 8, "2026-02-05", 6, "N\u00e4rvaro", 0, None),
            (9, 9, "2026-02-05", 2, "N\u00e4rvaro", 0, None),
            (10, 10, "2026-02-05", 7, "Fr\u00e5nvaro", 0, "VAB i familjen"),
        ],
    )

    cur.executemany(
        "INSERT INTO clubs VALUES (?, ?, ?, ?, ?, ?)",
        [
            (1, "Kodklubben", "Programmering och webb", "Tisdag", 1, 4),
            (2, "L\u00e4xhj\u00e4lpen", "Studiest\u00f6d och planering", "Onsdag", 3, 6),
            (3, "Spr\u00e5kverkstan", "Engelska och svenska", "Torsdag", 4, 3),
            (4, "H\u00e4lsogruppen", "Motion och v\u00e4lm\u00e5ende", "Fredag", 6, 5),
        ],
    )

    conn.commit()
    conn.close()


if __name__ == "__main__":
    workspace_root = Path(__file__).resolve().parent
    db_file = workspace_root / "skola.db"
    build_database(db_file)
    print(f"Created {db_file}")
