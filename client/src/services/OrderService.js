import Api from '@/services/Api.js';

const OrderService = {
    getOrders(params) {
        return Api.get('/orders', { params });
    },
    getOrderById(order_id) {
        return Api.get('/orders/'+order_id);
    },
    addOrder(orderData) {
        orderData['status'] = 'pending'; // Set the status to 'pending' before sending the request
        return Api.post('/orders', orderData);
    },
    updateOrder(order_id, orderData) {
        return Api.put('/orders/'+order_id, orderData);
    },
    deleteOrder(order_id) {
        return Api.delete('/orders/'+order_id);
    }
}

export default OrderService;