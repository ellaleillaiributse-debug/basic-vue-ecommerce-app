<template>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <nav class="navbar">
        <h1>APP NAME</h1>
        <div class="search">

            <input type="text" placeholder="Search..." />
            <Search class="search-icon " />
        </div>
        <div class="user">
            <div class="cart">
            <ShoppingCart />
            <span>3</span>
            </div>
            <div class="identifiers">
            <UserCircle2  class="user-icon"/>
            </div>
            <div class="names">
                <h3>John Doe</h3>
                <span>johndoe@gmail.com</span>
            </div>
            <ChevronDown />
        </div>
    </nav>
</template>

<script>
import {
    ChevronDown,
    Search,
    ShoppingCart,
    UserCircle2,

} from '@lucide/vue'

export default {
    components: {
        Search,
        ShoppingCart,
        ChevronDown,
        UserCircle2,
    }

}
</script>

<style scoped>
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: rgb(255, 255, 255);
    border-bottom: 1px solid black;
}

.search {
    display: flex;
    align-items: center;
    width: 40%;
    padding: 5px 13px;
    border: 1px solid #ccc;
    border-radius: 20px;
    justify-content: space-between;


}

.search input {
    border: none;
    outline: none;
}

.user,
.identifiers,
.names {
    display: flex;
    gap: 10px;
}

.names {
    flex-direction: column;
    align-items: start;
    gap: 0;

    span {
        font-size: 12px;
    }

    h3 {
        font-size: 17px;
    }
}

.cart {
    position: relative;
    span {
        position: absolute;
        background-color: red;
        color: white;
        border-radius: 100%;
        padding: 2px 6px;
        font-size: 10px;
        top: -10px;
        right: -10px;   
        display: flex;        justify-content: center;
        align-items: center;
    }
}
</style>