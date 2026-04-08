import db from './db.js';


const searchPlayer = (limit, offset) => {
    const players = db.prepare(`
        SELECT * 
        FROM Player p 
        JOIN Cleats c ON p.Player_id = c.p_id
        JOIN Shoulder_Pads s ON p.Player_id = s.p_id 
        JOIN Helmet h ON p.Player_id = h.p_id
        LIMIT ? OFFSET ?
    `).all(limit, offset);

    return players;
};


const getAllPlayers = () => {
    const players = db.prepare(`
        SELECT * 
        FROM Player p 
        LEFT JOIN Cleats c ON p.Player_id = c.p_id
        LEFT JOIN Shoulder_Pads s ON p.Player_id = s.p_id 
        LEFT JOIN Helmet h ON p.Player_id = h.p_id
    `).all();

    return players;
};

const postPlayer = player => {
    try {
        const playerResult = db.prepare(`
            INSERT INTO Player (P_name)
            VALUES (?)
        `).run(player.name);

        const newP_id = playerResult.lastInsertRowid;

        db.prepare(`
            INSERT INTO Cleats (c_name, c_size, p_id)
            VALUES (?, ?, ?)
        `).run(
            player.c_name,
            player.c_size,
            newP_id
        );

        db.prepare(`
            INSERT INTO Shoulder_Pads (sp_size, p_id)
            VALUES (?, ?)
        `).run(
            player.sp_size,
            newP_id
        );

        db.prepare(`
            INSERT INTO Helmet (h_size, p_id)
            VALUES (?, ?)
        `).run(
            player.h_size,
            newP_id
        );

        return {
            status: 'success',
            id: newP_id
        };

    } catch (error) {
        console.log(error);
        return {
            status: 'error',
            message: error.message
        };
    }
};

export default { searchPlayer, postPlayer, getAllPlayers };