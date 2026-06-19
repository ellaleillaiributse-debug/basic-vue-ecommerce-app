<template>
  <div class="register-container">

    <!-- Header -->
    <div class="header">
      <button class="back-btn" @click="handleBack">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <h1 class="title">Inscription</h1>
    </div>

    <!-- ───── ÉTAPE 1 : Infos personnelles ───── -->
    <div v-if="step === 1" class="step-content">
      <p class="section-label">Informations personnelles</p>

      <input v-model="form.nom" type="text" placeholder="Nom" class="input-field" />
      <input v-model="form.prenom" type="text" placeholder="Prenom" class="input-field" />

      <div class="select-wrapper">
        <select v-model="form.genre" class="input-field select">
          <option value="" disabled>Genre</option>
          <option value="homme">Homme</option>
          <option value="femme">Femme</option>
          <option value="autre">Autre</option>
        </select>
        <svg class="select-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>

      <div class="input-icon-wrapper">
        <input v-model="form.dateNaissance" type="date" class="input-field date-input" :class="{ 'has-value': form.dateNaissance }" placeholder="Date de naissance" />
        <svg v-if="!form.dateNaissance" class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
      </div>

      <input v-model="form.nationalite" type="text" placeholder="Nationnalite" class="input-field" />
      <input v-model="form.etablissement" type="text" placeholder="Etablissement secondaire" class="input-field" />
    </div>

    <!-- ───── ÉTAPE 2 : Suite infos + Parents ───── -->
    <div v-if="step === 2" class="step-content">
      <p class="section-label">Informations personnelles</p>

      <input v-model="form.noteExetat" type="number" placeholder="Note obtenue à l'exetat" class="input-field" />
      <input v-model="form.telephone" type="tel" placeholder="Telephone" class="input-field" />
      <input v-model="form.email" type="email" placeholder="Amail" class="input-field" />

      <p class="section-label">Parents</p>

      <input v-model="form.nomMere" type="text" placeholder="Nom du mère" class="input-field" />
      <input v-model="form.nomPere" type="text" placeholder="Nom du père" class="input-field" />
    </div>

    <!-- ───── ÉTAPE 3 : Origines + Adresse ───── -->
    <div v-if="step === 3" class="step-content">
      <p class="section-label">Origines</p>

      <input v-model="form.origineProvince" type="text" placeholder="Province" class="input-field" />
      <input v-model="form.origineCommune" type="text" placeholder="Commune" class="input-field" />

      <div class="select-wrapper">
        <select v-model="form.colline" class="input-field select">
          <option value="" disabled>Colline</option>
          <option value="colline1">Colline 1</option>
          <option value="colline2">Colline 2</option>
          <option value="colline3">Colline 3</option>
        </select>
        <svg class="select-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>

      <p class="section-label">Adresse actuelle</p>

      <input v-model="form.adresseProvince" type="text" placeholder="Province" class="input-field" />
      <input v-model="form.adresseEmail" type="email" placeholder="Email" class="input-field" />
    </div>

    <!-- ───── ÉTAPE 4 : Fichiers ───── -->
    <div v-if="step === 4" class="step-content">
      <p class="section-label">Fichiers</p>

      <!-- Upload Carte nationale -->
      <label class="upload-zone">
        <input type="file" accept="image/*,.pdf" class="file-input" @change="onCarteChange" />
        <div class="upload-content">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4a90d9" stroke-width="2" stroke-linecap="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
          <span class="upload-label">{{ carteFileName || 'Carte national ID' }}</span>
        </div>
      </label>

      <!-- Upload Photo passport -->
      <label class="upload-zone">
        <input type="file" accept="image/*" class="file-input" @change="onPhotoChange" />
        <div class="upload-content">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#555" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          <span class="upload-label photo-label">Photo passport</span>
          <span v-if="!photoFileName" class="choose-btn">Choisir un photo</span>
          <span v-else class="choose-btn">{{ photoFileName }}</span>
        </div>
      </label>
    </div>

    <!-- Progress dots -->
    <div class="progress-dots">
      <span v-for="i in 4" :key="i" class="dot" :class="{ active: step === i }"></span>
    </div>

    <!-- Button -->
    <button class="btn-next" @click="handleNext">
      <span v-if="step < 4">Suivant <span class="arrow">›</span></span>
      <span v-else>S'inscrire <span class="check">✓</span></span>
    </button>

  </div>
</template>

<script>
export default {
  name: 'RegisterPage',
  data() {
    return {
      step: 1,
      carteFileName: '',
      photoFileName: '',
      form: {
        nom: '', prenom: '', genre: '', dateNaissance: '', nationalite: '', etablissement: '',
        noteExetat: '', telephone: '', email: '', nomMere: '', nomPere: '',
        origineProvince: '', origineCommune: '', colline: '',
        adresseProvince: '', adresseEmail: ''
      }
    }
  },
  methods: {
    handleBack() {
      if (this.step > 1) {
        this.step--
      } else {
        this.$router.go(-1)
      }
    },
    handleNext() {
      if (this.step < 4) {
        this.step++
      } else {
        this.$router.push('/')
      }
    },
    onCarteChange(e) {
      this.carteFileName = e.target.files[0]?.name || ''
    },
    onPhotoChange(e) {
      this.photoFileName = e.target.files[0]?.name || ''
    }
  }
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  padding: 48px 24px 32px;
  max-width: 430px;
  margin: 0 auto;
  box-sizing: border-box;
}

/* Header */
.header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}

.back-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

.title {
  font-size: 22px;
  font-weight: 800;
  color: #1a1a2e;
  margin: 0;
}

/* Step content */
.step-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-label {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 4px 0 2px 0;
}

/* Inputs */
.input-field {
  width: 100%;
  padding: 16px 18px;
  border: 1.5px solid #ddd;
  border-radius: 12px;
  font-size: 15px;
  color: #333;
  background: #fff;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s;
  appearance: none;
  -webkit-appearance: none;
}

.input-field::placeholder { color: #bbb; }
.input-field:focus { border-color: #4a90d9; }

/* Date input */
.input-icon-wrapper {
  position: relative;
}

.date-input {
  color: #bbb;
}
.date-input.has-value { color: #333; }
.date-input::-webkit-calendar-picker-indicator { opacity: 0; position: absolute; right: 0; width: 100%; cursor: pointer; }

.input-icon {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

/* Select */
.select-wrapper {
  position: relative;
}

.select {
  color: #bbb;
  cursor: pointer;
  padding-right: 40px;
}

.select-arrow {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

/* Upload zones */
.upload-zone {
  display: block;
  border: 2px dashed #b0c4de;
  border-radius: 14px;
  background: #f0f4fc;
  cursor: pointer;
  margin-bottom: 4px;
}

.file-input {
  display: none;
}

.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 36px 20px;
}

.upload-label {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

.photo-label {
  font-weight: 700;
  font-size: 16px;
}

.choose-btn {
  background: #1a2744;
  color: #fff;
  font-size: 13px;
  font-weight: 100;
  padding: 10px 24px;
  border-radius: 50px;
  margin-top: 4px;
  word-break: break-all;
  text-align: center;
}

/* Progress dots */
.progress-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 24px 0 20px;
}

.dot {
  width: 40px;
  height: 5px;
  border-radius: 4px;
  background: #ddd;
  transition: background 0.3s;
}

.dot.active {
  background: #1a2744;
}

/* Button */
.btn-next {
  width: 100%;
  padding: 20px;
  border-radius: 16px;
  background: #1a2744;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: opacity 0.2s;
}

.btn-next:hover { opacity: 0.88; }

.arrow, .check {
  font-size: 20px;
  line-height: 1;
}
</style>
