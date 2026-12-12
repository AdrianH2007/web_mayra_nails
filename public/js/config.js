const CLOUDINARY_CONFIG = {
  cloudName: "sp5okimq",      // Reemplaza con tu Cloud Name de Cloudinary
  uploadPreset: "mayra_nails" // Reemplaza con tu Upload Preset (Unsigned)
};

const firebaseConfig = {
  apiKey: "AIzaSyCkLj0A0hPDQmDmqUbUXwsO22V79MTE6ss",
  authDomain: "mayra-nails.firebaseapp.com",
  projectId: "mayra-nails",
  storageBucket: "mayra-nails.firebasestorage.app",
  messagingSenderId: "184441934212",
  appId: "1:184441934212:web:a975ca6df6b1602a97cdd1"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// ==========================================
// SUBIDA DE IMÁGENES A CLOUDINARY
// ==========================================
async function subirImagenCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);
  formData.append("folder", "mayra-nails");

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`, {
    method: "POST",
    body: formData
  });

  if (!res.ok) {
    throw new Error("Error al subir la imagen a Cloudinary. Verifica tu cloudName y uploadPreset.");
  }
  const data = await res.json();
  return data.secure_url;
}