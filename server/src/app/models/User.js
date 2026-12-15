const crypto = require('crypto');
const db = require('../../config/database.js');
const { hashPassword } = require('../http/helper/password.js');

const SALT_ROUNDS = 10;

class User {
    static table = 'users';

    static async all() {
        return db(this.table).select('*');
    }

    static async find(id) {
        return db(this.table).where({ id }).first();
    }

    static async findByEmail(email) {
        return db(this.table).where({ email }).first();
    }

    static async create(data) {
        const id = crypto.randomUUID();
        data.password = await hashPassword(data.password, SALT_ROUNDS);

        await db(this.table).insert({id, ...data});
        return this.find(id);
    }
}

module.exports = User;