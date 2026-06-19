<template>
  <div class="forgot-container">
    <!-- Back button -->
    <button class="back-btn" @click="$router.go(-1)">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>

    <!-- University seal -->
    <div class="logo-wrapper">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="university-seal">
        <circle cx="100" cy="100" r="97" fill="#c9a227" />
        <circle cx="100" cy="100" r="88" fill="#1a2744" />
        <circle cx="100" cy="100" r="72" fill="white" />
        <rect x="72" y="60" width="56" height="68" rx="4" fill="#1a2744" />
        <line x1="100" y1="60" x2="100" y2="128" stroke="white" stroke-width="1.5" />
        <line x1="72" y1="94" x2="128" y2="94" stroke="white" stroke-width="1.5" />
        <rect x="77" y="67" width="18" height="12" rx="1" fill="white" />
        <line x1="86" y1="67" x2="86" y2="79" stroke="#1a2744" stroke-width="1" />
        <rect x="104" y="72" width="20" height="6" rx="1" fill="white" />
        <polygon points="114,64 124,72 104,72" fill="white" />
        <text x="83" y="118" font-size="14" font-weight="bold" fill="white" font-family="serif">U</text>
        <rect x="106" y="100" width="3" height="18" fill="white" />
        <rect x="111" y="100" width="3" height="18" fill="white" />
        <rect x="116" y="100" width="3" height="18" fill="white" />
        <rect x="104" y="98" width="18" height="3" fill="white" />
        <path d="M28,100 Q20,80 30,60 Q35,70 32,85 Q38,68 45,55 Q48,68 42,80 Q50,65 58,58 Q58,72 50,83" fill="none" stroke="#c9a227" stroke-width="3" stroke-linecap="round" />
        <path d="M172,100 Q180,80 170,60 Q165,70 168,85 Q162,68 155,55 Q152,68 158,80 Q150,65 142,58 Q142,72 150,83" fill="none" stroke="#c9a227" stroke-width="3" stroke-linecap="round" />
        <text x="58" y="145" font-size="7" fill="#c9a227" font-family="sans-serif" font-weight="bold">EST.</text>
        <text x="130" y="145" font-size="7" fill="#c9a227" font-family="sans-serif" font-weight="bold">1991</text>
        <polygon points="100,150 102,156 108,156 103,160 105,166 100,162 95,166 97,160 92,156 98,156" fill="#c9a227" />
        <path id="topArc" d="M 25,100 A 75,75 0 0,1 175,100" fill="none" />
        <text font-size="11" font-weight="bold" fill="white" font-family="sans-serif" letter-spacing="3">
          <textPath href="#topArc" startOffset="8%">UNIVERSITY</textPath>
        </text>
        <path id="bottomArc" d="M 28,108 A 72,72 0 0,0 172,108" fill="none" />
        <text font-size="6.5" fill="white" font-family="sans-serif" letter-spacing="1.5">
          <textPath href="#bottomArc" startOffset="4%">LOREM IPSUM DOLOR SIT AMET</textPath>
        </text>
      </svg>
    </div>

    <p class="subtitle">Veuillez fournir les<br />informations suivantes</p>

    <form class="form" @submit.prevent="handleContinue">
      <input
        v-model="matricule"
        type="text"
        placeholder="Matricule"
        class="input-field"
      />
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="input-field"
      />

      <button class="btn-continue" type="submit">
        Continuer <span class="arrow">›</span>
      </button>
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
  name: 'ForgotPasswordPage',
  data() {
    return {
      matricule: '',
      email: ''
    }
  },
  methods: {
    handleContinue() {
      if (this.matricule && this.email) {
        this.$router.push('/verify')
      }
    }
  }
}
</script>

<style scoped>
.forgot-container {
  min-height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 28px 0;
  max-width: 430px;
  margin: 0 auto;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}

.back-btn {
  align-self: flex-start;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-bottom: 20px;
}

.logo-wrapper {
  margin-bottom: 16px;
}

.university-seal {
  width: 160px;
  height: 160px;
}

.subtitle {
  font-size: 16px;
  color: #999;
  text-align: center;
  line-height: 1.6;
  margin: 0 0 32px 0;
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

.btn-continue {
  width: 100%;
  padding: 20px;
  border-radius: 16px;
  background: #1a2744;
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 8px;
  transition: opacity 0.2s;
}

.btn-continue:hover {
  opacity: 0.88;
}

.arrow {
  font-size: 22px;
  line-height: 1;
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
