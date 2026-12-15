const crypto = require('crypto');
const db = require('../../config/database.js');

class Order {
    static table = 'orders';

    static async all() {
        return db(this.table)
            .select('orders.*', 'users.username as user_name')
            .join('users', 'orders.user_id', 'users.id');
    }

    static async paginate({ search = '', page = 1, limit = 10}) {
        const offset = (page - 1) * limit;

        const baseQuery = db(this.table)
            .join('users', 'orders.user_id', 'users.id');

        if(search) {
            baseQuery.where((builder) => {
                builder
                    .where('orders.product_name', 'like', `%${search}%`)
                    .orWhere('orders.status', 'like', `%${search}%`)
            })
        }

        const countResult = await baseQuery
            .clone()
            .count('orders.id as total')
            .first();
        
        const orders = await baseQuery
            .select('orders.*', 'users.username as user_name')
            .orderBy('orders.created_at', 'desc')
            .limit(limit)
            .offset(offset);

        return {
            orders,
            total: Number(countResult.total) || 0,
        };
    }

    static async find(id) {
        return db(this.table)
            .select('orders.*', 'users.username as user_name')
            .where({ 'orders.id': id })
            .join('users', 'orders.user_id', 'users.id')
            .first();
    }

    static async create(data) {
        const id = crypto.randomUUID();
        await db(this.table).insert({id, ...data});
        return this.find(id);
    }

    static async update(id, data) {
        await db(this.table).where({ id }).update(data);
        return this.find(id);
    }

    static async destroy(id) {
        return db(this.table).where({ id }).del();
    }
}

module.exports = Order;