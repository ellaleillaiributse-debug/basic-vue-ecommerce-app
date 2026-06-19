<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="items.image" :alt="items.name" loading="lazy" />
      <span class="product-brand">{{ items.brand }}</span>
    </div>

    <div class="product-info">
      <h3 class="product-name">{{ items.name }}</h3>
      <p class="product-price">{{ items.price.toLocaleString() }} <span>Fbu</span></p>

      <div class="product-actions">
        <button class="btn-buy" @click="acheter">Acheter</button>
        <button class="btn-cart" @click="ajouterPanier" title="Ajouter au panier">
          <ShoppingCart :size="18" />
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ShoppingCart } from '@lucide/vue';
import { useCartStore } from '../stores/cartStore';

export default {
  name: 'ProductCard',
  components: { ShoppingCart },
  props: {
    items: { type: Object, required: true }
  },
  setup() {
    const cartStore = useCartStore();
    return { cartStore };
  },
  methods: {
    acheter() {
      this.cartStore.clearCart();
      this.cartStore.addToCart(this.items);
      this.$router.push('/cart');
    },
    ajouterPanier() {
      this.cartStore.addToCart(this.items);
    }
  }
}
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  overflow: hidden;
  background-color: #fff;
  border: 1px solid #e8e8e8;
  transition: box-shadow 0.25s ease, transform 0.25s ease;
}

.product-card:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.product-image {
  position: relative;
  overflow: hidden;
  background: #f8f8f8;
}

.product-image img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.04);
}

.product-brand {
  position: absolute;
  top: 8px;
  left: 8px;
  background: rgba(0,0,0,0.55);
  color: white;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: 20px;
}

.product-info {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.product-name {
  font-size: 0.95rem;
  font-weight: 600;
  margin: 0;
  color: #222;
  line-height: 1.3;
}

.product-price {
  font-size: 1rem;
  font-weight: 700;
  color: #007bff;
  margin: 0;
}

.product-price span {
  font-size: 0.8rem;
  font-weight: 400;
  color: #888;
}

.product-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}

.btn-buy {
  flex: 1;
  background-color: #007bff;
  color: white;
  border: none;
  padding: 9px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background 0.2s;
}

.btn-buy:hover {
  background-color: #0056b3;
}

.btn-cart {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: #f0f6ff;
  border: 1px solid #c8e0ff;
  border-radius: 8px;
  color: #007bff;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s;
}

.btn-cart:hover {
  background-color: #dceeff;
}

@media (max-width: 480px) {
  .product-image img {
    height: 160px;
  }
}
</style>
