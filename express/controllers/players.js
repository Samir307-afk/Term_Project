import playersModel from '../models/players.js';

const searchPlayer = (req, res) => {
    const limit = Number(req.query.limit) || 5;
    const offset = Number(req.query.offset) || 0;

    const players = playersModel.searchPlayer(limit, offset);

    if (!players || players.length === 0) {
        return res.status(404).json({
            message: 'No players found'
        });
    }

    res.status(200).json({
        players: players.map(player => ({
            id: player.Player_id,
            name: player.P_name,
            cleatsid: player.Cleatsid,
            c_name: player.c_name,
            c_size: player.c_size,
            sp_id: player.sp_id,
            sp_size: player.sp_size,
            h_id: player.h_id,
            h_size: player.h_size,
            links: [
                {
                    rel: "self",
                    href: `/api/v1/players/${player.Player_id}`
                },
                {
                    rel: "collection",
                    href: `/api/v1/players`
                }
            ]
        }))
    });
};

const getAllPlayers = (req, res) => {
    const players = playersModel.getAllPlayers();

    if (!players || players.length === 0) {
        return res.status(404).json({
            message: 'No players found'
        });
    }

    res.status(200).json({
        players: players.map(player => ({
            id: player.Player_id,
            name: player.P_name,
            cleatsid: player.Cleatsid,
            c_name: player.c_name,
            c_size: player.c_size,
            sp_id: player.sp_id,
            sp_size: player.sp_size,
            h_id: player.h_id,
            h_size: player.h_size,
            links: [
                {
                    rel: "self",
                    href: `/api/v1/players/${player.Player_id}`
                },
                {
                    rel: "collection",
                    href: `/api/v1/players`
                }
            ]
        }))
    });
};

const postPlayer = (req, res) => {
    if (res.locals.errors.length !== 0) {
        return res.status(400).json({
            status: 400,
            message: res.locals.errors
        });
    }

    const result = playersModel.postPlayer(req.body);

    if (result.status === 'error') {
        return res.status(500).json({
            message: 'Something went wrong'
        });
    }

    res.status(201).json({
        player: {
            id: result.id,
            name: req.body.name,
            cleatsid: req.body.cleatsid,
            c_name: req.body.c_name,
            c_size: req.body.c_size,
            sp_id: req.body.sp_id,
            sp_size: req.body.sp_size,
            h_id: req.body.h_id,
            h_size: req.body.h_size
        },
        links: [
            {
                rel: "self",
                href: `/api/v1/players/${result.id}`
            },
            {
                rel: "collection",
                href: `/api/v1/players`
            }
        ]
    });
};

export { searchPlayer, getAllPlayers, postPlayer };