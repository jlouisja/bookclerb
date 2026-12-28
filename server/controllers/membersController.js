import Member from '../src/models/memberModel.js';
import mongoose from 'mongoose';

// get all members
export const getMembers = async (req, res, next) => {
	try {
		const members = await Member.find().sort({ createdAt: -1 });
		res.json(members);
	} catch (err) {
		next(err);
	}
};

// get member by id
export const getMemberById = async (req, res, next) => {
	try {
		if (!mongoose.isValidObjectId(req.params.id)) {
			return res.status(400).json({ error: 'Invalid member id' });
		}
		const member = await Member.findById(req.params.id);
		if (!member) return res.status(404).json({ error: 'member not found' });
		res.json(member);
	} catch (err) {
		next(err);
	}
};

// get member by name
export const getMemberByName = async (req, res, next) => {
	try {
		const member = await Member.findOne({ name: req.params.name });
		if (!member) return res.status(404).json({ error: 'member not found' });
		res.json(member);
	} catch (err) {
		next(err);
	}
};

// get member URL
export const getMemberURL = async (req, res, next) => {
	try {
		if (!mongoose.isValidObjectId(req.params.id)) {
			return res.status(400).json({ error: 'Invalid member id' });
		}
		const member = await Member.findById(req.params.id);
		if (!member) return res.status(404).json({ error: 'member not found' });
		res.json({ url: member.goodreadsURL });
	} catch (err) {
		next(err);
	}
};
