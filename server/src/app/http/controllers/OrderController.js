const Order = require('../../models/Order');
const OrderResource = require('../resources/OrderResource');

class OrderController {
    // GET /orders
    static async index(req, res) {
        try {
            const search = req.query.search || '';
            const page = parseInt(req.query.page, 10) || 1;
            const limit = parseInt(req.query.limit, 10) || 10;

            // Pass pagination and search options to your Order model
            const { orders, total } = await Order.paginate({ search, page, limit });
            return res.json({ 
                data: OrderResource.collection(orders),
                meta: {
                    current_page: page,
                    per_page: limit,
                    total: total,
                    last_page: Math.ceil(total / limit) || 1
                }
            });
        } catch (error) {
            console.error('INDEX ERROR:', error);
            return res.status(500).json({ message: error.message });
        }
    }

    static async show(req, res) {
        try {
            const order = await Order.find(req.params.id)
            if (!order) {
                return res.status(404).json({ message: 'Order not found' });
            }

            return res.json({
                data: OrderResource.make(order)
            })
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    // POST /orders
    static async store(req, res) {
        try {
            const orderData = {
                ...req.validated,
                user_id: req.user.id,
            };

            // Uses only the validated data from StoreOrderRequest
            const order = await Order.create(orderData);
            return res.status(201).json({
                message: 'Order created successfully',
                data: OrderResource.make(order),
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    // UPDATE /orders/:id
    static async update(req, res) {
        try {
            const order = await Order.update(req.params.id, req.validated);
            return res.status(200).json({
                message: 'Order updated successfully',
                data: OrderResource.make(order),
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    // DELETE /orders/:id
    static async destroy(req, res) {
        try {
            await Order.destroy(req.params.id);
            return res.status(200).json({
                message: 'Order deleted successfully',
            });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }
}

module.exports = OrderController;