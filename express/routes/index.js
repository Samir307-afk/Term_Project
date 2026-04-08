import express from 'express';
const router = express.Router();

import playersRouter from './players.js';

router.use('/players',playersRouter);

export default router;