<template>
  <div>
    <Navbar />
    <Hero v-if="$route.name === 'homepage'" /> <!-- v-if -->

    <!-- router -->
    <!-- <ProductsPage /> -->
    <Filter/>

    <router-view></router-view>

    <Footer /> <!-- v-if -->
  </div>
</template>

<script>
import Footer from './components/Footer.vue';
import Hero from './components/Hero.vue';
import Navbar from './components/Navbar.vue';
import Filter from './components/Filter.vue';
import ProductCard from './components/ProductCard.vue';

export default {
  components: {
    Navbar,
    Hero,
    Filter,
    ProductCard,
    Footer,
  }
}
</script>
