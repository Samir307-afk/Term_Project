import express from 'express';
const playersRouter = express.Router();

import { getAllPlayers, searchPlayer, postPlayer } from '../controllers/players.js';
import playerValidator from '../validators/players.js';

playersRouter.get('/', getAllPlayers);
playersRouter.get('/search', searchPlayer);
playersRouter.post('/', [playerValidator], postPlayer);

export default playersRouter;