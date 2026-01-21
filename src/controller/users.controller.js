const service = require('../services/users.service');


exports.getUsers = async (req, res) => {
    const users = await service.getAll();
    res.json(users);
};


exports.getUserById = async (req, res) => {
    const user = await service.getById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
};


exports.createUser = async (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email required' });
    }


    const user = await service.create({ name, email });
    res.status(201).json(user);
};


exports.updateUser = async (req, res) => {
    const updated = await service.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json(updated);
};


exports.deleteUser = async (req, res) => {
    const deleted = await service.remove(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
};