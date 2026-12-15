class OrderResource {
  static make(order) {
    return {
      id: order.id,
      productName: order.product_name,
      quantity: Number(order.quantity),
      status: order.status,
      dueDate: order.due_date,
      userId: order.user_id,
      userName: order.user_name,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    };
  }

  static collection(orders) {
    return orders.map((order) => this.make(order));
  }
}

module.exports = OrderResource;