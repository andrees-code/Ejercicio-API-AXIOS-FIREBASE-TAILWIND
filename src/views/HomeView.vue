<template>
  <div class="min-h-screen bg-gray-50 font-sans text-gray-900">
    <nav class="p-5 bg-white border-b flex justify-between items-center sticky top-0 z-10">
      <h1 class="text-xl font-bold tracking-tight">RICK & MORTY</h1>
      <div class="flex gap-4 items-center">
        <router-link to="/login" class="text-sm font-medium text-gray-600 hover:text-indigo-600">Login</router-link>
        <router-link to="/favoritos" class="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-semibold">Mis Favoritos</router-link>
      </div>
    </nav>

    <div v-if="loading" class="text-center mt-20 text-gray-500">Cargando personajes...</div>

    <main v-else class="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
      <div v-for="pj in personajes" :key="pj.id" class="bg-white border rounded-lg overflow-hidden shadow-sm">
        <img :src="pj.image" class="w-full h-64 object-cover border-b">
        <div class="p-4">
          <h3 class="font-bold text-lg truncate">{{ pj.name }}</h3>
          <p class="text-gray-500 text-sm mb-4">{{ pj.status }} — {{ pj.gender }}</p>

          <button
            @click="addFavorito(pj)"
            :disabled="esFavorito(pj.id)"
            :class="[
              'w-full py-2 rounded font-semibold transition text-sm border',
              esFavorito(pj.id)
                ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed'
                : 'border-indigo-600 text-indigo-600 hover:bg-indigo-50'
            ]"
          >
            {{ esFavorito(pj.id) ? 'YA EN FAVORITOS' : 'AÑADIR A FAVORITOS' }}
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { auth } from '../firebase/config';
import { onAuthStateChanged } from 'firebase/auth';

const personajes = ref([]);
const favoritosIds = ref([]);
const loading = ref(true);
const router = useRouter();


const getStorageKey = () => auth.currentUser ? `favs_${auth.currentUser.uid}` : null;

const cargarFavoritos = () => {
  const key = getStorageKey();
  if (key) {
    const favs = JSON.parse(localStorage.getItem(key)) || [];
    favoritosIds.value = favs.map(f => f.id);
  } else {
    favoritosIds.value = [];
  }
};

const fetchPersonajes = async () => {
  try {
    const res = await fetch('https://rickandmortyapi.com/api/character');
    const data = await res.json();
    personajes.value = data.results;
  } finally {
    loading.value = false;
  }
};

const addFavorito = (pj) => {
  if (!auth.currentUser) {
    alert("Inicia sesión para añadir favoritos");
    router.push('/login');
    return;
  }

  const key = getStorageKey();
  const favsActuales = JSON.parse(localStorage.getItem(key)) || [];

  if (favsActuales.some(item => item.id === pj.id)) return;

  favsActuales.push({
    id: pj.id,
    name: pj.name,
    image: pj.image,
    status: pj.status,
    gender: pj.gender
  });

  localStorage.setItem(key, JSON.stringify(favsActuales));
  favoritosIds.value.push(pj.id); // Actualiza la UI al instante
};

const esFavorito = (id) => favoritosIds.value.includes(id);

onMounted(() => {
  fetchPersonajes();

  onAuthStateChanged(auth, () => {
    cargarFavoritos();
  });
});
</script>


