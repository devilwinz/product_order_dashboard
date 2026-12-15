<script setup>
  import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
  import { faPlus } from '@fortawesome/free-solid-svg-icons'
  import { ref } from 'vue'
  import OrderService from '@/services/OrderService.js'

  const productionOrders = ref([]);

  const searchQuery = ref('');

  OrderService.getOrders(searchQuery.value).then(response => {
    productionOrders.value = response.data.data;
    console.log(productionOrders.value)
  }).catch(error => {
    console.error('Error fetching orders:', error);
  });

  const addOrderForm = ref({
    productName: '',
    quantity: 0,
    dueDate: ''
  });

  var errorMessage = ref({

  });

  const addProductionOrder = async (order) => {
    errorMessage.value = {};

    try {
      const response = await OrderService.addOrder(order);
      productionOrders.value.push(response.data);
      closeAddProductionOrderModal();
    } catch (error) {
      console.error('Error adding order:', error.response?.data?.message || error.message);
      errorMessage.value = error.response?.data?.errors || {};
    }
  }

  const isOpenAddProductionOrderModal = ref(false)

  const openAddProductionOrderModal = () => {
    isOpenAddProductionOrderModal.value = true
  }

  const closeAddProductionOrderModal = () => {
    isOpenAddProductionOrderModal.value = false
  }

  const capitalize = (str) => {
    if (!str) return ''
    return str.charAt(0).toUpperCase() + str.slice(1)
  }
</script>
<template>
  <div class="card">
    <div class="card-header">
      <div class="col-10">
        <h2>Production Orders</h2>
      </div>
      <div class="col-2">
        <button class="add-button" @click="openAddProductionOrderModal">
          <FontAwesomeIcon :icon="faPlus" />
          Add Order
        </button>
      </div>
    </div>
    <div class="card-body">
      <div class="filter-container">
        <form id="search">
          Search <input name="query" v-model="searchQuery">
        </form>
      </div>
      <table class="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <!-- Sample data for demonstration -->
          <tr v-for="order in productionOrders" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ order.productName }}</td>
            <td>{{ order.quantity }}</td>
            <td>{{ capitalize(order.status) }}</td>
            <td>{{ order.dueDate }}</td>
            <td>
              <button class="edit-btn">Edit</button>
              <button class="delete-btn">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div 
    v-if="isOpenAddProductionOrderModal" 
    class="modal-overlay"
    @click.self="closeAddProductionOrderModal"
  >
    <div class="modal-box">
      <div class="modal-header">
        <h2>Add Production Order</h2>
        <button class="close-btn" @click="closeAddProductionOrderModal">&times;</button>
      </div>
      <form @submit.prevent="addProductionOrder(addOrderForm)" class="modal-body">
        <div class="form-group">
          <label for="product_name">Product Name</label>
          <input v-model="addOrderForm.productName" type="text" id="product_name" required placeholder="Enter product name" />
          <span v-if="errorMessage?.product_name" class="error-text">
            {{ errorMessage.product_name[0] }}
          </span>
        </div>

        <div class="form-group">
          <label for="quantity">Quantity</label>
          <input v-model="addOrderForm.quantity" type="number" id="quantity" required min="1" placeholder="0" />
          <span v-if="errorMessage?.quantity" class="error-text">
            {{ errorMessage.quantity[0] }}
          </span>
        </div>

        <div class="form-group">
          <label for="due_date">Due Date</label>
          <input v-model="addOrderForm.dueDate" type="date" id="due_date" required />
          <span v-if="errorMessage?.due_date" class="error-text">
            {{ errorMessage.due_date[0] }}
          </span>
        </div>

        <div class="modal-footer">
          <button type="button" class="cancel-btn" @click="closeAddProductionOrderModal">
            Cancel
          </button>
          <button type="submit" class="save-btn">
            Save Order
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.card {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 20px auto;
  overflow: hidden
}

.card-header {
  background-color: #0d6efd;
  color: white;
  padding: 0px 10px;
  display: flex;
  flex-wrap: wrap;
}

.card-body {
  margin-top: 10px;
  padding: 20px;
}

.orders-table {
  width: 100%;
  border-collapse: collapse;
}

.orders-table th, .orders-table td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

.orders-table th {
  background-color: #f4f6f8;
  font-weight: bold;
  text-align: center;
}

.filter-container {
  margin-bottom: 15px;
  display: flex;
  justify-content: flex-start;
}

.col-10 {
  flex: 10;
  display: flex;
  justify-content: center;
  align-items: center;
}

.col-2 {
  flex: 2;
  display: flex;
  justify-content: end;
  align-items: center;
}

.add-button {
  background-color: #ffffff;
  color: #0d6efd;
  border: none;
  margin-right: 5px;
  padding: 10px 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px; /* Space between icon and text */
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-box {
  background: #ffffff;
  color: #333;
  width: 90%;
  max-width: 450px;
  border-radius: 6px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
  margin-bottom: 15px;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.25rem;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

.modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal-body .form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-weight: 500;
}

.modal-body label {
  align-self: flex-start;
  font-weight: 500;
}

.modal-body input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.modal-body select {
  padding: 8px;
  border-radius: 4px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
}

.cancel-btn {
  background: #6c757d;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.save-btn {
  background: #0d6efd;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.modal-body input.input-error {
  border-color: #dc3545;
}

.error-text {
  color: #dc3545;
  font-size: 0.82rem;
  text-align: left;
}
</style>