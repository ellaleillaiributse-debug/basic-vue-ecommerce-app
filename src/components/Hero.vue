<template>
    <section class="hero">
            <h1>Decouvrer votre style unique!</h1>
            <p> Explorez des collections modernes et originales,penser pour sublimer votre style.Oser affirmer votre
                personnalité avec des pieces uniques,concues pour celles et ceux qui font la difference <br>.</p>
            <!-- <img src="../components/01 Online shopping 1.png" alt="Image de la section hero" class="hero-image1">
            <img src="../components/01 Online shopping 2.png" alt="Image de la section hero" class="hero-image2"> -->
    </section>
</template>
<script>
export default {

}
</script>
<style scoped>
.hero {
    height: 50vh;
    background-image: url('../components/Frame\ 6.png');
    background-size: cover;
    background-position: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;

}

.hero h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: white;
    padding: 10px;
    
}

.hero p {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    color: white;
    width: 50%;
}

.hero-image1 {
    position: absolute;
    width: 200px;
    height: 100px;
    z-index: 1;    
}

.hero-image2 {
    position: absolute;
    max-width: 100%;
    height: auto;
    bottom: 100px;
    right: 0;
}
</style>
