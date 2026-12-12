const SESSION_KEY = "mayra_admin_session";

async function inicializarDatosPorDefecto() {
  try {
    // 1. Verificar cuenta admin por defecto
    const adminsSnap = await db.collection("admins").limit(1).get();
    if (adminsSnap.empty) {
      await db.collection("admins").doc("admin-principal").set({
        username: "admin",
        password: "admin123",
        esPrincipal: true
      });
    }

    // 2. Verificar categorías iniciales
    const catsSnap = await db.collection("categorias").limit(1).get();
    if (catsSnap.empty) {
      const iniciales = [
        "Acrílicas Esculpidas",
        "Baby Boomer",
        "Manicura Semipermanente",
        "Pedicura Spa"
      ];
      for (const nombre of iniciales) {
        await db.collection("categorias").add({ nombre });
      }
    }

    // 3. Verificar configuración de tema
    const cfgDoc = await db.collection("configuracion").doc("general").get();
    if (!cfgDoc.exists) {
      await db.collection("configuracion").doc("general").set({ theme: "rosado" });
    }
  } catch (err) {
    console.error("Error inicializando datos en Firestore:", err);
  }
}

// --- ADMINS ---
async function getAdmins() {
  const snap = await db.collection("admins").get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

async function loginAdmin(username, password) {
  await inicializarDatosPorDefecto();
  const snap = await db.collection("admins").get();
  const admins = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  const found = admins.find(
    a => a.username.toLowerCase() === username.trim().toLowerCase() && a.password === password
  );
  if (!found) return null;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(found));
  return found;
}

function getAdminLogueado() {
  const raw = sessionStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

function logoutAdmin() {
  sessionStorage.removeItem(SESSION_KEY);
  window.location.href = "../index.html";
}

// --- CATEGORÍAS ---
async function getCategorias() {
  const snap = await db.collection("categorias").orderBy("nombre").get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// --- PRODUCTOS / DISEÑOS ---
async function getProductos() {
  const snap = await db.collection("productos").orderBy("creadoEn", "desc").get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// --- TEMA ACTIVO ---
async function getTemaActivo() {
  const doc = await db.collection("configuracion").doc("general").get();
  return doc.exists && doc.data().theme ? doc.data().theme : "rosado";
}

async function setTemaActivo(themeId) {
  await db.collection("configuracion").doc("general").set({ theme: themeId }, { merge: true });
}

// --- ANIMACIÓN NAVBAR iOS ---
window.addEventListener("scroll", () => {
  const nav = document.getElementById("iosNavbar");
  if (!nav) return;
  if (window.scrollY > 35) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});