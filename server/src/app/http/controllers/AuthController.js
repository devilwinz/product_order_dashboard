const { generateToken } = require('../helper/jwt.js');
const User = require('../../models/User.js');
const { verifyPassword } = require('../helper/password.js');
const UserResource = require('../resources/UserResource.js');

class AuthController {
    // POST /register
    static async register(req, res) {
        try {
            const queryData = req.body;
            var user = await User.findByEmail(queryData.email);
            if (user) {
                return res.status(409).json({ message: 'User already exists' });
            }

            user = await User.create(queryData);

            const token = generateToken({ id: user.id, email: user.email });

            return res.status(201).json({
                message: 'User registered successfully',
                data: { 
                    user: UserResource.make(user), 
                    token:token    
                },
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    // POST /login
    static async login(req, res) {
        try {
            const user = await User.findByEmail(req.body.email);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }

            const isPasswordValid = await verifyPassword(req.body.password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({ message: 'Invalid password' });
            }

            const token = generateToken({ id: user.id, email: user.email });

            return res.status(200).json({
                message: 'Login successful',
                data: { 
                    user: UserResource.make([user]), 
                    token:token    
                },
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    static async me(req, res) {
        try {
            const user = await User.find(req.body.id);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            
            return res.status(200).json({
                message: 'User found',
                data: { user }
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }
}

module.exports = AuthController;