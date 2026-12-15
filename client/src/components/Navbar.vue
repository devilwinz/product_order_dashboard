<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
    import { ref, watch } from 'vue'
    import { RouterLink, useRouter, useRoute } from 'vue-router'

    const router = useRouter()
    const route = useRoute()

    const isMenuOpen = ref(false)
    const isLoggedIn = ref(!!localStorage.getItem('token'))

    // Re-check token whenever the route changes (after login/logout)
    watch(
        () => route.fullPath,
        () => {
            isLoggedIn.value = !!localStorage.getItem('token')
        }
    )

    const toggleMenu = () => {
        isMenuOpen.value = !isMenuOpen.value
    }

    const closeMenu = () => {
        isMenuOpen.value = false
    }

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        isLoggedIn.value = false
        closeMenu()
        router.push('/login')
    };
</script>

<template>
  <nav class="navbar">
    <div class="nav-container">
        <!-- Logo -->
        <RouterLink to="/" @click="closeMenu">
            <img alt="Vue logo" class="nav-logo" src="../assets/logo.png">
        </RouterLink>

        <!-- Mobile Hamburger Button -->
        <button class="nav-toggle" @click="toggleMenu" aria-label="Toggle navigation">
        ☰
        </button>

        <!-- Navigation Links -->
        <ul class="nav-links" :class="{ active: isMenuOpen }">
            <li><RouterLink to="/" @click="closeMenu">Home</RouterLink></li>

            <!-- Only show when logged in -->
            <template v-if="isLoggedIn">
                <li><RouterLink to="/production-order" @click="closeMenu">Production Order</RouterLink></li>
                <li><a href="#" @click.prevent="logout">Logout</a></li>
            </template>

            <!-- Only show when logged out -->
            <template v-else>
                <li><RouterLink to="/login" @click="closeMenu">Login</RouterLink></li>
                <li><RouterLink to="/register" @click="closeMenu">Register</RouterLink></li>
            </template>
        </ul>
    </div>
  </nav>
</template>

<style scoped>
    .navbar {
        background-color: #1e293b;
        color: #ffffff;
        padding: 1rem 1.5rem;
    }

    .nav-container {
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
    }

    .nav-logo {
        width: 25px;
        height: 25px;
    }

    .nav-links {
        list-style: none;
        display: flex;
        gap: 1.5rem;
        margin: 0;
        padding: 0;
    }

    .nav-links a {
        color: #cbd5e1;
        text-decoration: none;
        font-weight: 500;
        transition: color 0.2s;
    }

    .nav-links a:hover,
    .nav-links a.router-link-active {
        color: #38bdf8; 
    }

    .nav-toggle {
        display: none;
        background: none;
        border: none;
        color: #ffffff;
        font-size: 1.5rem;
        cursor: pointer;
    }

    /* Mobile Responsive Styles */
    @media (max-width: 768px) {
        .nav-toggle {
            display: block;
        }

        .nav-links {
            display: none;
            width: 100%;
            flex-direction: column;
            gap: 1rem;
            padding-top: 1rem;
        }

        .nav-links.active {
            display: flex;
        }
    }
</style>