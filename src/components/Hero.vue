<template>
    <div class="hero">
        <div class="hero-overlay"></div>

        <div class="hero-content">
            <h1 class="hero-titre">Decouvre votre <br> style Unique</h1>
            <p class="hero-text">
                Explorer des collections modernes et originales pour sublimer votre style.
                Oser affirmer votre personnalité à travers des pièces uniques,
                conçues pour celles ou ceux qui font la différence.
            </p>
            <a href="#products" class="hero-btn">Voir les produits</a>
        </div>

        <div class="hero-images">
            <img src="/images/01 Online Shopping 1.png" alt="Shopping 1" class="hero-img hero-img-left" />
            <img src="/images/01 Online Shopping 5.png" alt="Shopping 2" class="hero-img hero-img-right" />
        </div>
    </div>
</template>

<script>
export default {}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Creepster&display=swap');

.hero {
    position: relative;
    width: 100%;
    min-height: 55vh;
    background-image: url('/images/Frame 6.png');
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    overflow: hidden;
}

.hero-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
}

.hero-content {
    position: relative;
    z-index: 2;
    padding: 40px 5%;
    max-width: 55%;
    color: white;
}

.hero-titre {
    font-family: 'Creepster', cursive;
    font-size: clamp(1.8rem, 4vw, 3rem);
    margin-bottom: 1rem;
    line-height: 1.2;
}

.hero-text {
    font-size: clamp(0.9rem, 1.5vw, 1.1rem);
    line-height: 1.6;
    margin-bottom: 1.5rem;
    opacity: 0.9;
}

.hero-btn {
    display: inline-block;
    background: #007bff;
    color: white;
    padding: 10px 24px;
    border-radius: 25px;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.95rem;
    transition: background 0.2s;
}

.hero-btn:hover {
    background: #0056b3;
}

.hero-images {
    position: absolute;
    right: 5%;
    bottom: 0;
    display: flex;
    gap: 12px;
    align-items: flex-end;
    z-index: 2;
}

.hero-img {
    width: clamp(80px, 10vw, 160px);
    height: auto;
    object-fit: contain;
    filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));
}

/* Tablet */
@media (max-width: 768px) {
    .hero-content {
        max-width: 65%;
    }

    .hero-images {
        right: 2%;
    }

    .hero-img {
        width: clamp(60px, 8vw, 110px);
    }
}

/* Mobile */
@media (max-width: 500px) {
    .hero {
        min-height: 45vh;
        flex-direction: column;
        align-items: flex-start;
    }

    .hero-content {
        max-width: 100%;
        padding: 30px 5% 10px;
    }

    .hero-images {
        position: relative;
        right: auto;
        bottom: auto;
        width: 100%;
        justify-content: flex-end;
        padding: 0 5% 10px;
    }

    .hero-img {
        width: clamp(60px, 22vw, 90px);
    }
}
</style>
