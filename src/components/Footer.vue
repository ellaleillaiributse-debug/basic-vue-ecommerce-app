<template>
    <div class="footer">
        <div class="footer1">
            APP NAME
        </div>

        <div class="footer-links">
            <h4>Links</h4>
            <a href="#">Accueil</a>
            <a href="#">Panier</a>
        </div>
        <div class="footer-social">
            <h4>Nous suivre</h4>
            <div class="social-links">
                <a href="#" aria-label="X" title="X">
                    <X size="20" />
                </a>
                <a href="#" aria-label="Globe" title="Globe">
                    <Globe size="20" />
                </a>
                <a href="#" aria-label="Share" title="Share">
                    <Share2 size="20" />
                </a>
            </div>
        </div>
        <div class="footer-contact">
            <h4>Contacts</h4>
            <p>Email:ellaleillaiributse@gmail.com</p>
            <p>Téléphone: +257 65448315</p>
            <p>WhatsApp: +257 65448315</p>
        </div>
        <div class="footer2">
            <p> 2025 © Tous droits réservés.</p>
        </div>
    </div>


</template>
<script>
import { X, Globe, Share2 } from '@lucide/vue'
export default {
    components: {
        X,
        Globe,
        Share2,
    }
}
</script>
<style>
.footer {
    background-color: gray;
    padding: 10px;
    margin: 12px;
    display: grid;
    grid-template-columns: 1fr 2fr 2fr 2fr 1fr;
    gap: 20px;
    border-radius: 20px;
}

.footer1 {
    font-weight: bolder;
    padding: 20px;
}

.footer2 {
    grid-column: 1 / -1;
    text-align: center;
    padding: 10px;
}

.footer-links a {
    text-decoration: none;
    margin-right: 10px;
    display: flex;
    text-decoration: underline;
}

.footer-social {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.social-links {
    display: flex;
    gap: 10px;
    align-items: center;
}

.social-links a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 12px;
    background-color: #111;
    color: white;
    text-decoration: none;
    font-size: 16px;
}

.footer-contact p {
    margin: 5px 0;
    display: flex;
    text-decoration: underline;
}
</style>