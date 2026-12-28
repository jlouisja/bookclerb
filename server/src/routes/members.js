import express from 'express';
import {
	getMembers,
	getMemberById,
	getMemberByName,
	getMemberURL,
} from '../../controllers/membersController.js';

const router = express.Router();

router.get('/', getMembers);
router.get('/:id', getMemberById);
router.get('/name/:name', getMemberByName);
router.get('/:id/url', getMemberURL);

export default router;
