<template>
    <div class="navbar">
        <h1 class="nom">APP NAME</h1>

        <div class="search-box">
            <input type="text" v-model="textSearch" placeholder="Rechercher..." />
            <Search class="icon" />
        </div>

        <div class="actions">
            <div @click="$router.push('/cart')" class="clickable-icon">
                <ShoppingCart />
                <span v-if="cartStore.cartCount > 0" class="cart-count">{{ cartStore.cartCount }}</span>
            </div>

            <div class="clickable-icon">
                <User class="utilisateur" />
                <ChevronDown class="fleche" />
            </div>
        </div>

        <!-- Mobile search bar (shows below navbar) -->
        <div class="search-box-mobile">
            <input type="text" v-model="textSearch" placeholder="Rechercher..." />
            <Search class="icon" />
        </div>
    </div>
</template>

<script>
import { Search, ShoppingCart, ChevronDown, User } from '@lucide/vue';
import { useCartStore } from '../stores/cartStore';

export default {
    name: 'Navbar',
    components: {
        Search,
        ShoppingCart,
        ChevronDown,
        User
    },
    data() {
        return {
            textSearch: ''
        }
    },
    watch: {
        textSearch(newValue) {
            this.cartStore.setKeyWOrd(newValue)
        }
    },
    emits: ['search'],
    setup() {
        const cartStore = useCartStore();
        return { cartStore };
    }
}
</script>

<style scoped>
.navbar {
    position: sticky;
    top: 0;
    left: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    padding: 10px 2rem;
    background-color: #f3f3f3;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    z-index: 10;
    gap: 10px;
}

.nom {
    font-size: 1.5rem;
    font-weight: bold;
    font-family: 'Arial', sans-serif;
    color: #333;
    margin: 0;
}

.search-box {
    display: flex;
    align-items: center;
    background-color: white;
    padding: 6px 12px;
    border-radius: 20px;
    width: 300px;
    border: 1px solid #ccc;
}

.search-box input {
    border: none;
    outline: none;
    width: 100%;
    color: gray;
    font-size: 1rem;
}

.search-box .icon {
    color: gray;
    margin-left: 0.5rem;
    cursor: pointer;
    flex-shrink: 0;
}

.actions {
    display: flex;
    align-items: center;
    gap: 16px;
}

.clickable-icon {
    display: flex;
    align-items: center;
    cursor: pointer;
    position: relative;
}

.cart-count {
    background-color: #ff0000;
    color: white;
    border-radius: 50%;
    padding: 1px 5px;
    font-size: 11px;
    position: absolute;
    top: -8px;
    right: -10px;
    min-width: 18px;
    text-align: center;
}

/* Mobile: hide desktop search, show full-width search below */
.search-box-mobile {
    display: none;
}

@media (max-width: 640px) {
    .search-box {
        display: none;
    }

    .search-box-mobile {
        display: flex;
        align-items: center;
        background-color: white;
        padding: 6px 12px;
        border-radius: 20px;
        border: 1px solid #ccc;
        width: 100%;
        order: 3;
    }

    .search-box-mobile input {
        border: none;
        outline: none;
        width: 100%;
        color: gray;
        font-size: 1rem;
    }

    .search-box-mobile .icon {
        color: gray;
        margin-left: 0.5rem;
        flex-shrink: 0;
    }

    .nom {
        font-size: 1.2rem;
    }

    .navbar {
        padding: 10px 1rem;
    }
}
</style>
