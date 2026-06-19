<template>
  <div class="welcome-container">
    <div class="logo-wrapper">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="university-seal">
        <!-- Outer gold ring -->
        <circle cx="100" cy="100" r="97" fill="#c9a227" />
        <!-- Inner navy ring -->
        <circle cx="100" cy="100" r="88" fill="#1a2744" />
        <!-- White inner circle -->
        <circle cx="100" cy="100" r="72" fill="white" />
        <!-- Navy shield background -->
        <rect x="72" y="60" width="56" height="68" rx="4" fill="#1a2744" />
        <!-- Shield quadrant lines -->
        <line x1="100" y1="60" x2="100" y2="128" stroke="white" stroke-width="1.5" />
        <line x1="72" y1="94" x2="128" y2="94" stroke="white" stroke-width="1.5" />
        <!-- Book icon (top-left quadrant) -->
        <rect x="77" y="67" width="18" height="12" rx="1" fill="white" />
        <line x1="86" y1="67" x2="86" y2="79" stroke="#1a2744" stroke-width="1" />
        <!-- Graduation cap (top-right quadrant) -->
        <rect x="104" y="72" width="20" height="6" rx="1" fill="white" />
        <polygon points="114,64 124,72 104,72" fill="white" />
        <!-- U letter (bottom-left) -->
        <text x="83" y="118" font-size="14" font-weight="bold" fill="white" font-family="serif">U</text>
        <!-- Columns (bottom-right) -->
        <rect x="106" y="100" width="3" height="18" fill="white" />
        <rect x="111" y="100" width="3" height="18" fill="white" />
        <rect x="116" y="100" width="3" height="18" fill="white" />
        <rect x="104" y="98" width="18" height="3" fill="white" />
        <!-- Gold laurel left -->
        <path d="M28,100 Q20,80 30,60 Q35,70 32,85 Q38,68 45,55 Q48,68 42,80 Q50,65 58,58 Q58,72 50,83" fill="none" stroke="#c9a227" stroke-width="3" stroke-linecap="round" />
        <!-- Gold laurel right -->
        <path d="M172,100 Q180,80 170,60 Q165,70 168,85 Q162,68 155,55 Q152,68 158,80 Q150,65 142,58 Q142,72 150,83" fill="none" stroke="#c9a227" stroke-width="3" stroke-linecap="round" />
        <!-- EST and year -->
        <text x="58" y="145" font-size="7" fill="#c9a227" font-family="sans-serif" font-weight="bold">EST.</text>
        <text x="130" y="145" font-size="7" fill="#c9a227" font-family="sans-serif" font-weight="bold">1991</text>
        <!-- Star at bottom -->
        <polygon points="100,150 102,156 108,156 103,160 105,166 100,162 95,166 97,160 92,156 98,156" fill="#c9a227" />
        <!-- UNIVERSITY text arc (top) -->
        <path id="topArc" d="M 25,100 A 75,75 0 0,1 175,100" fill="none" />
        <text font-size="11" font-weight="bold" fill="white" font-family="sans-serif" letter-spacing="3">
          <textPath href="#topArc" startOffset="8%">UNIVERSITY</textPath>
        </text>
        <!-- Bottom text arc -->
        <path id="bottomArc" d="M 28,108 A 72,72 0 0,0 172,108" fill="none" />
        <text font-size="6.5" fill="white" font-family="sans-serif" letter-spacing="1.5">
          <textPath href="#bottomArc" startOffset="4%">LOREM IPSUM DOLOR SIT AMET</textPath>
        </text>
      </svg>
    </div>

    <h1 class="welcome-title">Bienvenue</h1>

    <p class="welcome-text">
      Si vous avez inscrit récemment, veuillez consulter votre email pour s'assurer que votre inscription a été accepté.
    </p>

    <div class="buttons-wrapper">
      <button class="btn btn-primary" @click="$router.push('/register')">
        S'inscrire
      </button>
      <button class="btn btn-secondary" @click="$router.push('/login')">
        Se connecter
      </button>
    </div>

    <p class="help-text">
      Besoin d'aide? Cliquer <a href="#" class="help-link">ici.</a>
    </p>
  </div>
</template>

<script>
export default {
  name: 'WelcomePage'
}
</script>

<style scoped>
.welcome-container {
  min-height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 32px;
  max-width: 430px;
  margin: 0 auto;
}

.logo-wrapper {
  margin-bottom: 28px;
}

.university-seal {
  width: 160px;
  height: 160px;
}

.welcome-title {
  font-size: 36px;
  font-weight: 800;
  color: #1a1a2e;
  margin: 0 0 20px 0;
  text-align: center;
}

.welcome-text {
  font-size: 15px;
  color: #888;
  text-align: center;
  line-height: 1.6;
  margin: 0 0 40px 0;
  max-width: 300px;
}

.buttons-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 28px;
}

.btn {
  width: 100%;
  padding:  12px;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.88;
}

.btn-primary {
  background-color: #1a2744;
  color: #ffffff;
  padding: 10px 24px;
}

.btn-secondary {
  background-color: transparent;
  color: #1a2744;
  border: 2px solid #1a2744;
}

.help-text {
  font-size: 14px;
  color: #555;
}

.help-link {
  color: #1a2744;
  font-weight: 600;
  text-decoration: underline;
}
</style>
