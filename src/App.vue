<template>
  <div class="app-container">
    <template v-if="!isAuthPage">
      <Navbar />
      <Hero v-if="$route.name === 'homepage'" />
    </template>

    <router-view></router-view>

    <Footer v-if="!isAuthPage" />
  </div>
</template>

<script>
import Footer from './components/Footer.vue';
import Hero from './components/Hero.vue';
import Navbar from './components/Navbar.vue';
import ProductsPage from './views/ProductsPage.vue';

export default {
  components: {
    Navbar,
    Hero,
    ProductsPage,
    Footer
  },
  computed: {
    isAuthPage() {
      return ['welcome', 'login', 'register', 'verify', 'forgot-password', 'reset-password'].includes(this.$route.name)
    }
  }
}
</script>

<style>
.app-container {
  position: relative;
}
</style>
