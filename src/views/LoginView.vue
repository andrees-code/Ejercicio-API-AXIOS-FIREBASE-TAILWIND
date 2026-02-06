<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 p-6 font-['Montserrat']">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md border border-gray-200">

      <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
        {{ isLogin ? 'Iniciar Sesión' : 'Crear Cuenta' }}
      </h2>

      <form @submit.prevent="submit" class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-gray-600 mb-1">Email</label>
          <input v-model="email" type="email" placeholder="tu@email.com" required
            class="w-full p-3 border rounded-md outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-600 mb-1">Contraseña</label>
          <input v-model="password" type="password" placeholder="••••••••" required
            class="w-full p-3 border rounded-md outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
        </div>

        <button class="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition">
          {{ isLogin ? 'Entrar' : 'Registrarse' }}
        </button>
      </form>

      <div class="mt-6 flex flex-col items-center gap-3 text-sm">
        <button @click="isLogin = !isLogin" class="text-indigo-600 hover:underline">
          {{ isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión' }}
        </button>

        <router-link to="/personajes" class="text-gray-400 hover:text-gray-600">
          ← Volver a Personajes
        </router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { loginUsuario, registrarUsuario, cerrarSesion } from '../firebase/auth';

const isLogin = ref(true);
const email = ref('');
const password = ref('');
const router = useRouter();

const submit = async () => {
  if (isLogin.value) {
    const res = await loginUsuario(email.value, password.value);
    if (res.ok) {
      router.push('/favoritos');
    } else {
      alert(res.error);
    }
  } else {
    const res = await registrarUsuario(email.value, password.value);
    if (res.ok) {
      await cerrarSesion();
      alert("¡Cuenta creada! Se ha enviado un correo de verificación. Por favor, verifícalo e inicia sesión.");
      isLogin.value = true;
      password.value = '';
    } else {
      alert(res.error);
    }
  }
};
</script>
