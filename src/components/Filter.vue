<template>
    <div class="filter">
        <h1>Filtres</h1>
        <h3>Par marque</h3>
        <label>
            <input type="checkbox">
            Nike
        </label>
        <label>
            <input type="checkbox">
            Adidas
        </label>
        <label>
            <input type="checkbox">
            New Balance
        </label>
        <label>
            <input type="checkbox">
            Puma
        </label>
            <label>
                <input type="checkbox">
                Balenciaga
            </label>
            <label>
                <input type="checkbox">
                Vans
            </label>
             <label>
                <input type="checkbox">
                Jordan
            </label>
        <h3>Par prix</h3>
        <label>
            <input type="checkbox">
            Moins de 25000 Fbu  
        </label>
        <label>
            <input type="checkbox">
             25000 Fbu - 50000 Fbu
        </label>
        <label>
            <input type="checkbox">
             50000Fbu - 100000 Fbu
        </label>
        <label>
            <input type="checkbox">
            Plus de 100000 Fbu
        </label>
            
    </div>
</template>
<script>
export default {
    
}
</script>
<style scoped>
  .filter {
    padding: 20px;
    background-color: #f5f5f5;
    border-radius: 8px;
    width: 250px;
    display: flex;
    flex-direction: column;
  }
  .label {
    display: flex;
    margin-bottom: 10px;
    align-items: center;
    gap: 10px;
  }  
</style>