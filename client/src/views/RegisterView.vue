
<script setup>
    import { ref } from 'vue';
    import AuthenticationService from '@/services/AuthenticationService.js';
    import { useRouter } from 'vue-router';

    const router = useRouter();
    const registerForm = ref({
        username: '',
        email: '',
        password: ''
    });

    const registerUser = async (formData) => {
        try {
            const response = await AuthenticationService.register(formData);
            
            const { token, user } = response.data.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            router.push('/production-order');
        } catch (error) {
            console.error('Error registering user:', error.response?.data?.message || error.message);
        }
    };
</script>

<template>
  <div class="register-view">
    <div class="register-container">
      <h1>Register</h1>
      <form @submit.prevent="registerUser(registerForm)">
        <div class="form-group">
          <label for="username">Username</label>
          <input v-model="registerForm.username" type="text" id="username" required placeholder="Enter your username" />
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input v-model="registerForm.email" type="email" id="email" required placeholder="Enter your email" />
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input v-model="registerForm.password" type="password" id="password" required placeholder="Enter your password" />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
    .register-view {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background-color: #f5f5f5;
    }
    
    .register-container {
        background-color: #fff;
        padding: 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        width: 400px;
    }
    
    h1 {
        text-align: center;
        margin-bottom: 1.5rem;
    }
    
    .form-group {
        margin-bottom: 1rem;
    }
    
    label {
        text-align: left;
        display: block;
        margin-bottom: 0.5rem;
        font-weight: bold;
    }
    
    input {
        width: 100%;
        padding: 0.5rem;
        border-radius: 4px;
        border: 1px solid #ccc;
    }
    
    button {
        width: 100%;
        padding: 0.75rem;
        background-color: #007bff;
        color: #fff;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1rem;
    }
</style>