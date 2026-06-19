<template>
    <aside class="filters">
        <h2 class="filter-title">Filtres</h2>

        <div class="filter-group">
            <h3>Par marques</h3>
            <label v-for="brand in brands" :key="brand.id" class="check-label">
                <input type="checkbox" :value="brand.name" v-model="selectedBrands" />
                {{ brand.name }}
            </label>
        </div>

        <div class="filter-group">
            <h3>Par prix</h3>
            <label v-for="price in priceRanges" :key="price.label" class="check-label">
                <input type="checkbox" :value="price" v-model="selectedPriceRanges" />
                {{ price.label }}
            </label>
        </div>

        <button v-if="hasFilters" class="reset-btn" @click="resetFilters">Réinitialiser</button>
    </aside>
</template>

<script>
export default {
    name: 'FilterComponent',
    data() {
        return {
            selectedBrands: [],
            selectedPriceRanges: [],
            brands: [
                { id: 1, name: 'Nike' },
                { id: 2, name: 'Adidas' },
                { id: 3, name: 'New Balance' },
                { id: 4, name: 'Vans' },
                { id: 5, name: 'Puma' },
                { id: 6, name: 'Jordan' },
                { id: 7, name: 'Balenciaga' }
            ],
            priceRanges: [
                { label: '0 - 20 000 Fbu',        min: 0,     max: 20000 },
                { label: '20 001 - 40 000 Fbu',   min: 20001, max: 40000 },
                { label: 'Plus de 40 000 Fbu',    min: 40001, max: 200000 }
            ]
        };
    },
    computed: {
        hasFilters() {
            return this.selectedBrands.length > 0 || this.selectedPriceRanges.length > 0;
        }
    },
    watch: {
        selectedBrands: { handler() { this.emitFilters(); }, deep: true },
        selectedPriceRanges: { handler() { this.emitFilters(); }, deep: true }
    },
    methods: {
        emitFilters() {
            this.$emit('filter-change', {
                brands: this.selectedBrands,
                priceRanges: this.selectedPriceRanges
            });
        },
        resetFilters() {
            this.selectedBrands = [];
            this.selectedPriceRanges = [];
        }
    }
}
</script>

<style scoped>
.filters {
    width: 220px;
    flex-shrink: 0;
    background-color: #f5f5f5;
    border-radius: 12px;
    padding: 16px;
}

.filter-title {
    font-size: 1.1rem;
    margin-bottom: 16px;
    color: #333;
}

.filter-group {
    margin-bottom: 20px;
}

.filter-group h3 {
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #888;
    margin-bottom: 10px;
}

.check-label {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 0.95rem;
    cursor: pointer;
}

.check-label input {
    accent-color: #007bff;
    width: 16px;
    height: 16px;
    cursor: pointer;
}

.reset-btn {
    width: 100%;
    padding: 8px;
    background: transparent;
    border: 1px solid #ccc;
    border-radius: 8px;
    color: #555;
    cursor: pointer;
    font-size: 0.9rem;
    transition: background 0.2s;
}

.reset-btn:hover {
    background: #e8e8e8;
}

/* Mobile: full width */
@media (max-width: 768px) {
    .filters {
        width: 100%;
    }
}
</style>
