<template>
  <div class="verify-container">
    <!-- Back button -->
    <button class="back-btn" @click="$router.go(-1)">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>

    <!-- Scroll + pencil illustration -->
    <div class="illustration">
      <!-- Green dots -->
      <div class="dot dot-top-right"></div>
      <div class="dot dot-mid-left"></div>

      <svg viewBox="0 0 180 160" xmlns="http://www.w3.org/2000/svg" class="scroll-svg">
        <!-- Yellow background blob -->
        <ellipse cx="85" cy="90" rx="62" ry="52" fill="#FFF9C4" />

        <!-- Scroll body -->
        <rect x="38" y="30" width="88" height="104" rx="6" fill="#F9D849" stroke="#2a2a2a" stroke-width="3" />

        <!-- Scroll top curl -->
        <rect x="38" y="24" width="88" height="18" rx="9" fill="#F0C830" stroke="#2a2a2a" stroke-width="3" />
        <rect x="48" y="24" width="68" height="18" rx="9" fill="#F9D849" stroke="#2a2a2a" stroke-width="3" />

        <!-- Scroll bottom curl -->
        <rect x="38" y="116" width="88" height="18" rx="9" fill="#F0C830" stroke="#2a2a2a" stroke-width="3" />
        <rect x="48" y="116" width="68" height="18" rx="9" fill="#F9D849" stroke="#2a2a2a" stroke-width="3" />

        <!-- Lines on scroll -->
        <line x1="58" y1="54" x2="118" y2="54" stroke="#2a2a2a" stroke-width="3" stroke-linecap="round" />
        <line x1="58" y1="68" x2="118" y2="68" stroke="#2a2a2a" stroke-width="3" stroke-linecap="round" />
        <line x1="58" y1="82" x2="100" y2="82" stroke="#2a2a2a" stroke-width="3" stroke-linecap="round" />
        <line x1="58" y1="96" x2="108" y2="96" stroke="#2a2a2a" stroke-width="3" stroke-linecap="round" />
        <line x1="58" y1="110" x2="90" y2="110" stroke="#2a2a2a" stroke-width="3" stroke-linecap="round" />

        <!-- Pencil body -->
        <g transform="rotate(-40, 120, 90)">
          <rect x="112" y="52" width="16" height="64" rx="3" fill="#4CAF50" stroke="#2a2a2a" stroke-width="2.5" />
          <!-- Pencil tip -->
          <polygon points="112,116 128,116 120,134" fill="#F9D849" stroke="#2a2a2a" stroke-width="2" />
          <polygon points="116,124 124,124 120,134" fill="#E53935" />
          <!-- Pencil top eraser -->
          <rect x="112" y="46" width="16" height="10" rx="2" fill="#EF9A9A" stroke="#2a2a2a" stroke-width="2" />
          <!-- Pencil shine -->
          <line x1="116" y1="56" x2="116" y2="112" stroke="rgba(255,255,255,0.3)" stroke-width="3" stroke-linecap="round" />
        </g>
      </svg>
    </div>

    <p class="description">
      Une code de verification a été<br />envoyer dans votre email.
    </p>

    <div class="code-section">
      <p class="code-label">Taper ce code ici:</p>

      <div class="otp-wrapper">
        <input
          v-for="(digit, index) in otp"
          :key="index"
          :ref="el => { if (el) inputs[index] = el }"
          v-model="otp[index]"
          type="text"
          inputmode="numeric"
          maxlength="1"
          class="otp-input"
          @input="onInput(index)"
          @keydown.backspace="onBackspace(index)"
        />
      </div>
    </div>

    <button class="btn-continue" @click="handleContinue">
      Continuer <span class="arrow">›</span>
    </button>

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
  name: 'VerificationPage',
  data() {
    return {
      otp: ['', '', '', ''],
      inputs: []
    }
  },
  methods: {
    onInput(index) {
      const val = this.otp[index]
      if (val && index < 3) {
        this.inputs[index + 1]?.focus()
      }
    },
    onBackspace(index) {
      if (!this.otp[index] && index > 0) {
        this.otp[index - 1] = ''
        this.inputs[index - 1]?.focus()
      }
    },
    handleContinue() {
      const code = this.otp.join('')
      if (code.length === 4) {
        this.$router.push('/reset-password')
      }
    }
  }
}
</script>

<style scoped>
.verify-container {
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
  margin-bottom: 16px;
}

.illustration {
  position: relative;
  width: 200px;
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}

.dot {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #4CAF50;
}

.dot-top-right {
  top: 10px;
  right: 10px;
}

.dot-mid-left {
  top: 50%;
  left: 4px;
}

.scroll-svg {
  width: 200px;
  height: 180px;
}

.description {
  font-size: 15px;
  color: #888;
  text-align: center;
  line-height: 1.6;
  margin: 0 0 32px 0;
}

.code-section {
  width: 100%;
  margin-bottom: 36px;
}

.code-label {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 20px 0;
}

.otp-wrapper {
  display: flex;
  gap: 14px;
}

.otp-input {
  flex: 1;
  height: 70px;
  border-radius: 12px;
  border: none;
  background: #eeeeee;
  text-align: center;
  font-size: 24px;
  font-weight: 700;
  color: #1a1a2e;
  outline: none;
  transition: background 0.2s, box-shadow 0.2s;
}

.otp-input:focus {
  background: #e0e8ff;
  box-shadow: 0 0 0 2px #4a90d9;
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
