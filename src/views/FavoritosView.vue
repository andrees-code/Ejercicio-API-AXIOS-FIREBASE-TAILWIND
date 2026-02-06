<template>
  <div class="min-h-screen bg-gray-50 font-sans text-gray-900 p-6">
    <header class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
      <div class="text-center md:text-left">
        <h1 class="text-2xl font-bold">Hola, <span class="text-indigo-600">{{ auth.currentUser?.email }}</span></h1>
        <p class="text-gray-500 text-sm">Gestiona tus personajes guardados</p>
      </div>

      <div class="flex items-center gap-4">
        <router-link to="/" class="text-sm font-semibold text-gray-600 hover:underline">Ir a los personajes</router-link>
        <button @click="logout" class="bg-gray-800 text-white px-5 py-2 rounded text-sm font-bold hover:bg-black transition">
          Cerrar Sesión
        </button>
      </div>
    </header>

    <div v-if="favoritos.length === 0" class="text-center py-20 bg-white border border-dashed rounded-lg max-w-7xl mx-auto">
      <p class="text-gray-400">No tienes personajes favoritos guardados.</p>
    </div>

    <div v-else class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      <div v-for="f in favoritos" :key="f.id" class="bg-white border rounded-lg p-3 shadow-sm flex flex-col items-center">
        <img :src="f.image" class="rounded-md w-full h-40 object-cover mb-3 grayscale-[0.2]">
        <p class="font-bold text-gray-800 text-center text-sm mb-3">{{ f.name }}</p>

        <button
          @click="eliminarFavorito(f.id)"
          class="text-xs font-bold text-rose-500 hover:text-rose-700 transition uppercase tracking-tighter"
        >
          Eliminar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { auth } from '../firebase/config';
import { cerrarSesion } from '../firebase/auth';
import { useRouter } from 'vue-router';

const favoritos = ref([]);
const router = useRouter();

const cargarFavoritos = () => {
  if (auth.currentUser) {
    const storageKey = `favs_${auth.currentUser.uid}`;
    favoritos.value = JSON.parse(localStorage.getItem(storageKey)) || [];
  }
};

const eliminarFavorito = (id) => {
  const storageKey = `favs_${auth.currentUser.uid}`;
  const nuevosFavs = favoritos.value.filter(f => f.id !== id);

  localStorage.setItem(storageKey, JSON.stringify(nuevosFavs));
  favoritos.value = nuevosFavs; // Actualiza la UI al instante
};

const logout = async () => {
  await cerrarSesion();
  router.push('/login');
};

onMounted(() => {
  cargarFavoritos();
});
</script>
<!---->
