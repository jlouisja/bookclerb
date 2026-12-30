import express from 'express';
import { getYearWrap } from '../../controllers/yearWrapController.js';

const router = express.Router();

router.get('/:year', getYearWrap);

export default router;
