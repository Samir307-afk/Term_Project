DROP TABLE IF EXISTS Cleats;
DROP TABLE IF EXISTS Shoulder_Pads;
DROP TABLE IF EXISTS Helmet;
DROP TABLE IF EXISTS Player;

CREATE TABLE Player (
    Player_id INTEGER PRIMARY KEY,
    P_name TEXT NOT NULL
);

CREATE TABLE Cleats (
    Cleatsid INTEGER PRIMARY KEY,
    c_name TEXT,
    c_size INTEGER,
    p_id INTEGER,
    FOREIGN KEY (p_id) REFERENCES Player(Player_id),
    CHECK (c_size > 0)
);

CREATE TABLE Shoulder_Pads (
    sp_id INTEGER PRIMARY KEY,
    sp_size TEXT,
    p_id INTEGER,
    FOREIGN KEY (p_id) REFERENCES Player(Player_id)
);

CREATE TABLE Helmet (
    h_id INTEGER PRIMARY KEY,
    h_size TEXT,
    p_id INTEGER,
    FOREIGN KEY (p_id) REFERENCES Player(Player_id)
);
INSERT INTO Player (Player_id, P_name)
VALUES
(1, 'Samir'),
(2, 'Alex');

INSERT INTO Cleats (Cleatsid, c_name, c_size, p_id)
VALUES
(1, 'Nike Vapor', 10, 1),
(2, 'Adidas Adizero', 11, 2);

INSERT INTO Shoulder_Pads (sp_id, sp_size, p_id)
VALUES
(1, 'M', 1),
(2, 'L', 2);

INSERT INTO Helmet (h_id, h_size, p_id)
VALUES
(1, 'M', 1),
(2, 'L', 2);