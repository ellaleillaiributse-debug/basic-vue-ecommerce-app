<template>
  <div class="reset-container">
    <!-- Illustration -->
    <div class="illustration">
      <!-- Green dots -->
      <div class="dot dot-top-left"></div>
      <div class="dot dot-top-right"></div>
      <div class="dot dot-bottom-left"></div>

      <svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" class="lock-svg">
        <!-- Gray background blob -->
        <ellipse cx="90" cy="110" rx="60" ry="42" fill="#e8eaf0" />

        <!-- Lock body -->
        <rect x="48" y="90" width="80" height="64" rx="12" fill="#5b9fd4" />
        <rect x="56" y="98" width="64" height="48" rx="8" fill="#7ab8e8" />

        <!-- Lock shackle -->
        <path d="M 65,90 L 65,68 A 25,25 0 0,1 115,68 L 115,90" fill="none" stroke="#1a6db5" stroke-width="12" stroke-linecap="round" />
        <path d="M 65,90 L 65,70 A 23,23 0 0,1 113,70 L 113,90" fill="none" stroke="#5b9fd4" stroke-width="8" stroke-linecap="round" />

        <!-- Stars / asterisks -->
        <text x="52" y="134" font-size="26" font-weight="900" fill="#1a3a6b" font-family="sans-serif" letter-spacing="6">***</text>

        <!-- Lock highlight -->
        <rect x="62" y="100" width="14" height="30" rx="7" fill="rgba(255,255,255,0.25)" />

        <!-- Green refresh circle -->
        <circle cx="140" cy="72" r="22" fill="#34c759" />
        <!-- Refresh arrow -->
        <path d="M 130,72 A 10,10 0 1,1 140,82" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round" />
        <polygon points="128,67 128,77 136,72" fill="white" />
      </svg>
    </div>

    <form class="form" @submit.prevent="handleReset">
      <input
        v-model="newPassword"
        type="password"
        placeholder="Nouveau mot de passe"
        class="input-field"
      />
      <input
        v-model="confirmPassword"
        type="password"
        placeholder="Comfirmer ce mot de passe"
        class="input-field"
      />

      <button class="btn-reset" type="submit">Reinitialiser</button>
    </form>

    <!-- Yellow geometric decoration -->
    <div class="geo-decoration">
      <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="geo-svg">
        <polygon points="80,160 200,60 200,160" fill="#F9D849" opacity="0.9" />
        <polygon points="120,160 200,100 200,160" fill="none" stroke="#F9D849" stroke-width="2" opacity="0.5" />
        <polygon points="60,160 180,80 200,160" fill="none" stroke="#F9D849" stroke-width="1.5" opacity="0.4" />
      </svg>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ResetPasswordPage',
  data() {
    return {
      newPassword: '',
      confirmPassword: ''
    }
  },
  methods: {
    handleReset() {
      if (this.newPassword && this.newPassword === this.confirmPassword) {
        this.$router.push('/login')
      }
    }
  }
}
</script>

<style scoped>
.reset-container {
  min-height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 28px 0;
  max-width: 430px;
  margin: 0 auto;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}

.illustration {
  position: relative;
  width: 220px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 36px;
}

.dot {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #34c759;
}

.dot-top-left  { top: 20px; left: 10px; }
.dot-top-right { top: 10px; right: 20px; }
.dot-bottom-left { bottom: 20px; left: 20px; }

.lock-svg {
  width: 220px;
  height: 200px;
}

.form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.input-field {
  width: 100%;
  padding: 18px 20px;
  border: 2px solid #4a90d9;
  border-radius: 14px;
  font-size: 16px;
  outline: none;
  box-sizing: border-box;
  color: #333;
  background: #fff;
  transition: border-color 0.2s;
}

.input-field::placeholder {
  color: #aaa;
}

.input-field:focus {
  border-color: #1a2744;
}

.btn-reset {
  width: 100%;
  padding: 20px;
  border-radius: 16px;
  background: #1a2744;
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  margin-top: 8px;
  transition: opacity 0.2s;
}

.btn-reset:hover {
  opacity: 0.88;
}

.geo-decoration {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 200px;
  height: 160px;
  pointer-events: none;
}

.geo-svg {
  width: 100%;
  height: 100%;
}
</style>
