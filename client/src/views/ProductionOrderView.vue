<script setup>
  import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
  import { faPen, faPlus, faTrashCan } from '@fortawesome/free-solid-svg-icons'
  import { ref, watch } from 'vue'
  import OrderService from '@/services/OrderService.js'

  const productionOrders = ref([]);

  const searchQuery = ref('');
  const currentPage = ref(1);
  const lastPage = ref(1);
  const perPage = ref(10);

  const getProductionOrder = async () => {
    OrderService.getOrders({
      search: searchQuery.value,
      page: currentPage.value,
      limit: perPage.value
    }).then(response => {
      productionOrders.value = response.data.data;
      lastPage.value = response.data.meta.last_page;
    }).catch(error => {
      console.error('Error fetching orders:', error);
    });
  }

  getProductionOrder()

  // Wait for 300ms after someone typing on the search query before it get production order
  let searchTimeout = null;
    watch(searchQuery, () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        currentPage.value = 1;
        getProductionOrder();
      }, 300);
  });

  // Change page handler
  const changePage = (newPage) => {
    if (newPage >= 1 && newPage <= lastPage.value) {
      currentPage.value = newPage;
      getProductionOrder();
    }
  }

  const getProductionOrderById = async (order_id) => {
    try {
      const response = await OrderService.getOrderById(order_id);
      var response_data = response.data.data;
      updateOrderForm.value = {
        id: response_data.id,
        productName: response_data.productName,
        quantity: response_data.quantity,
        status: response_data.status,
        dueDate: response_data.dueDate
      };
      
    } catch (error) {
      console.error('Error adding order:', error.response?.data?.message || error.message);
      errorMessage.value = error.response?.data?.errors || {};
    }
  }

  const addOrderForm = ref({
    productName: '',
    quantity: 0,
    dueDate: ''
  });

  const updateOrderForm = ref({
    productName: '',
    quantity: 0,
    status: '',
    dueDate: ''
  });

  var errorMessage = ref({});
  var updateErrorMessage = ref({});
  var deleteErrorMessage = ref('');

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

  const updateProductionOrder = async (order_id, order) => {
    updateErrorMessage.value - {};

    try {
      delete order['id'];
      await OrderService.updateOrder(order_id, order);
      getProductionOrder();
      closeUpdateProductionOrderModal();
    } catch (error) {
      updateErrorMessage.value = error.response?.data?.errors || {};
    }
  }

  const deleteProductionOrder = async (order_id) => {
    try {
      await OrderService.deleteOrder(order_id);
      getProductionOrder();
      closeDeleteProductionOrderModal();
    } catch (error) {
      deleteErrorMessage.value = error.response?.data?.message;
    }
  }

  const isOpenAddProductionOrderModal = ref(false)

  const openAddProductionOrderModal = () => {
    errorMessage.value = {};
    isOpenAddProductionOrderModal.value = true
  }

  const closeAddProductionOrderModal = () => {
    errorMessage.value = {};
    isOpenAddProductionOrderModal.value = false
  }

  const isOpenUpdateProductionOrderModal = ref(false)

  const openUpdateProductionOrderModal = (order_id) => {
    errorMessage.value = {};
    getProductionOrderById(order_id);
    isOpenUpdateProductionOrderModal.value = true
  }

  const closeUpdateProductionOrderModal = () => {
    errorMessage.value = {};
    updateOrderForm.value = {
      productName: '',
      quantity: 0,
      status: '',
      dueDate: ''
    };
    isOpenUpdateProductionOrderModal.value = false
  }

  const isOpenDeleteProductionOrderModal = ref(false)
  const delete_order_id = ref('')

  const openDeleteProductionOrderModal = (order_id) => {
    delete_order_id.value = order_id;
    isOpenDeleteProductionOrderModal.value = true
  }

  const closeDeleteProductionOrderModal = () => {
    delete_order_id.value = '';
    isOpenDeleteProductionOrderModal.value = false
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
        <form id="search" class="col-6 justify-content-start">
          <label for="search-input">Search : </label>
          <input 
            id="search-input"
            name="query" 
            v-model="searchQuery" 
            placeholder="Search product name & status" 
          />
        </form>
        <form id="page_limit" class="col-6 justify-content-end">
          <label for="per_page">Per Page : </label>
          <input
            id="per_page"
            name="per_page"
            type="number"
            v-model="perPage"
          />   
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
            <td class="action-field">
              <button class="edit-btn" @click="openUpdateProductionOrderModal(order.id)">
                <FontAwesomeIcon :icon="faPen" />
                Edit
              </button>
              <button class="delete-btn" @click="openDeleteProductionOrderModal(order.id)">
                <FontAwesomeIcon :icon="faTrashCan" />
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="pagination-container">
        <button 
          class="page-btn" 
          :disabled="currentPage === 1" 
          @click="changePage(currentPage - 1)"
        >
          Previous
        </button>
        
        <span>Page {{ currentPage }} of {{ lastPage }}</span>
        
        <button 
          class="page-btn" 
          :disabled="currentPage === lastPage" 
          @click="changePage(currentPage + 1)"
        >
          Next
        </button>
      </div>
    </div>
  </div>

  <!-- Add Modal -->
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
            Add Order
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- Update Modal -->
  <div
    v-if="isOpenUpdateProductionOrderModal"
    class="modal-overlay"
    @click.self="closeUpdateProductionOrderModal"
  >
    <div class="modal-box">
      <div class="modal-header">
        <h2>Edit Production Order</h2>
        <button class="close-btn" @click="closeUpdateProductionOrderModal">&times;</button>
      </div>
      <form @submit.prevent="updateProductionOrder(updateOrderForm.id ,updateOrderForm)" class="modal-body">
        <div class="form-group">
          <label for="product_name">Product Name</label>
          <input v-model="updateOrderForm.productName" type="text" id="product_name" required placeholder="Enter product name" />
          <span v-if="updateErrorMessage?.product_name" class="error-text">
            {{ updateErrorMessage.product_name[0] }}
          </span>
        </div>

        <div class="form-group">
          <label for="quantity">Quantity</label>
          <input v-model="updateOrderForm.quantity" type="number" id="quantity" required min="1" placeholder="0" />
          <span v-if="updateErrorMessage?.quantity" class="error-text">
            {{ updateErrorMessage.quantity[0] }}
          </span>
        </div>

        <div class="form-group">
          <label for="status">Status</label>
          <select v-model="updateOrderForm.status">
            <option disabled value="">Select a status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div class="form-group">
          <label for="due_date">Due Date</label>
          <input v-model="updateOrderForm.dueDate" type="date" id="due_date" required />
          <span v-if="updateErrorMessage?.due_date" class="error-text">
            {{ updateErrorMessage.due_date[0] }}
          </span>
        </div>

        <div class="modal-footer">
          <button type="button" class="cancel-btn" @click="closeAddProductionOrderModal">
            Cancel
          </button>
          <button type="submit" class="save-btn">
            Update Order
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- Delete Modal -->
  <div
    v-if="isOpenDeleteProductionOrderModal"
    class="modal-overlay"
    @click.self="closeDeleteProductionOrderModal"
  >
    <div class="modal-box">
      <div class="modal-header">
        <h2>Delete Production Order</h2>
        <button class="close-btn" @click="closeDeleteProductionOrderModal">&times;</button>
      </div>
      <form @submit.prevent="deleteProductionOrder(delete_order_id)" class="modal-body">
        <p>
          Are you sure you want to delete order with ID {{ delete_order_id }}?
        </p>
        <div class="modal-footer">
          <button type="button" class="cancel-btn" @click="closeDeleteProductionOrderModal">
            Cancel
          </button>
          <button type="submit" class="delete-btn">
            Delete Order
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

.col-2 {
  flex: 2;
  display: flex;
  justify-content: end;
  align-items: center;
}

.col-6{
  flex: 10;
  display: flex;
  justify-content: center;
  align-items: center;
}

.col-10 {
  flex: 10;
  display: flex;
  justify-content: center;
  align-items: center;
}

.justify-content-end{
  justify-content: end;
}

.justify-content-start{
  justify-content: start;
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

.action-field button {
  margin-left: 5px;
}

.edit-btn {
  background: #198754;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn {
  background: #dc3545;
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

.pagination-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 15px;
}

.page-btn {
  background-color: #0d6efd;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 4px;
  cursor: pointer;
}

.page-btn:disabled {
  background-color: #6c757d;
  cursor: not-allowed;
  opacity: 0.65;
}
</style>