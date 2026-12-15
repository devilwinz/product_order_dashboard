import Api from '@/services/Api.js';

const OrderService = {
    getOrders() {
        return Api.get('/orders');
    },
    addOrder(orderData) {
        orderData['status'] = 'pending'; // Set the status to 'pending' before sending the request
        return Api.post('/orders', orderData);
    }
}

export default OrderService;