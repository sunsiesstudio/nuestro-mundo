// Cuentas y guardado en Firebase (Auth + Firestore).
// Estructura:
//   users/{uid}                    { worldId }
//   worlds/{wid}                   { title, music, gift, owner, members[], giftOpen, created }
//   worlds/{wid}/places/{pid}      datos del lugar (sin foto)
//   worlds/{wid}/photos/{pid}      { data: dataURL JPEG comprimido }
//   worlds/{wid}/gifts/{gid}       { paper, to, from, msg, created }
//   invites/{code}                 { worldId, by }
import {FIREBASE_CONFIG} from './firebase-config.js?v=202612042257';

const V = '10.12.5';
const CDN = `https://www.gstatic.com/firebasejs/${V}/`;
export const cloudConfigured = !!(FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);

let F = null; // loaded SDK modules
async function sdk() {
  if (F) return F;
  const [app, auth, fs] = await Promise.all([import(CDN + 'firebase-app.js'), import(CDN + 'firebase-auth.js'), import(CDN + 'firebase-firestore.js')]);
  const a = app.initializeApp(FIREBASE_CONFIG);
  // Caché local persistente: lo que guardas queda en el navegador al momento y se sube en cuanto hay red.
  let D;
  try { D = fs.initializeFirestore(a, {localCache: fs.persistentLocalCache({tabManager: fs.persistentMultipleTabManager()})}); }
  catch (e) { D = fs.getFirestore(a); }
  F = {app, auth, fs, A: auth.getAuth(a), D};
  F.A.languageCode = 'es';
  return F;
}

const ERR = {
  'auth/invalid-email': 'Ese email no parece válido.',
  'auth/missing-password': 'Falta la contraseña.',
  'auth/weak-password': 'La contraseña tiene que tener al menos 6 caracteres.',
  'auth/email-already-in-use': 'Ya hay una cuenta con ese email. Prueba a entrar.',
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/wrong-password': 'Email o contraseña incorrectos.',
  'auth/user-not-found': 'No hay ninguna cuenta con ese email.',
  'auth/too-many-requests': 'Demasiados intentos. Espera un momento.',
  'auth/popup-closed-by-user': 'Se ha cerrado la ventana de Google antes de terminar.',
  'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase (Authentication → Settings → Authorized domains).',
  'auth/network-request-failed': 'No hay conexión.',
  'auth/requires-recent-login': 'Por seguridad, vuelve a entrar y repite el borrado.',
  'permission-denied': 'Firebase no deja guardar. Revisa que las reglas de Firestore estén publicadas.',
  'no-world': 'No se ha podido abrir tu mundo. Recarga la página.',
  'need-password': 'Escribe tu contraseña para confirmar.',
  'unavailable': 'Sin conexión. Se guardará en cuanto vuelva la red.',
};
export const authError = e => ERR[e && e.code] || ('No se ha podido. Vuelve a intentarlo.' + (e && e.code ? ' (' + e.code + ')' : ''));

export async function onUser(cb) { const {auth, A} = await sdk(); return auth.onAuthStateChanged(A, cb); }
export async function signInGoogle() {
  const {auth, A} = await sdk(); const p = new auth.GoogleAuthProvider();
  try { return await auth.signInWithPopup(A, p); }
  catch (e) { if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') return auth.signInWithRedirect(A, p); throw e; }
}
export async function signInEmail(email, pass) { const {auth, A} = await sdk(); return auth.signInWithEmailAndPassword(A, email, pass); }
export async function signUpEmail(email, pass, name) { const {auth, A} = await sdk(); const r = await auth.createUserWithEmailAndPassword(A, email, pass); if (name) await auth.updateProfile(r.user, {displayName: name}); return r; }
export async function resetPassword(email) { const {auth, A} = await sdk(); return auth.sendPasswordResetEmail(A, email); }
export async function signOut() { const {auth, A} = await sdk(); return auth.signOut(A); }

// Waits until every local write has reached the server.
export async function flushed() { const {fs, D} = await sdk(); return fs.waitForPendingWrites(D); }

// Borra la cuenta y todo lo suyo. Si el mundo es compartido, solo te quita de él.
export async function deleteAccount(user, pass) {
  const {auth, fs, D} = await sdk();
  const fresh = async () => {
    const google = user.providerData.some(p => p.providerId === 'google.com');
    if (google) await auth.reauthenticateWithPopup(user, new auth.GoogleAuthProvider());
    else { if (!pass) { const e = new Error('pass'); e.code = 'need-password'; throw e; } await auth.reauthenticateWithCredential(user, auth.EmailAuthProvider.credential(user.email, pass)); }
  };
  if (pass || Date.now() - Date.parse(user.metadata.lastSignInTime || 0) > 4 * 60 * 1000) await fresh();
  const uref = fs.doc(D, 'users', user.uid);
  const us = await fs.getDoc(uref).catch(() => null);
  const wid = us && us.exists() && us.data().worldId;
  if (wid) {
    const wref = fs.doc(D, 'worlds', wid);
    const w = await fs.getDoc(wref).catch(() => null);
    const members = (w && w.exists() && w.data().members) || [];
    if (members.length <= 1) {
      for (const sub of ['places', 'photos', 'gifts']) {
        const s = await fs.getDocs(fs.collection(D, 'worlds', wid, sub));
        for (const d of s.docs) await fs.deleteDoc(d.ref);
      }
      await fs.deleteDoc(wref);
    } else {
      const left = members.filter(m => m !== user.uid);
      await fs.updateDoc(wref, {members: left, ...(w.data().owner === user.uid ? {owner: left[0]} : {})});
    }
  }
  await fs.deleteDoc(uref).catch(() => {});
  try { await auth.deleteUser(user); }
  catch (e) { if (e.code === 'auth/requires-recent-login') { await fresh(); await auth.deleteUser(user); } else throw e; }
  try { await fs.terminate(D); await fs.clearIndexedDbPersistence(D); } catch (e) {}
}

function rid(n = 20) { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'; let s = ''; const r = crypto.getRandomValues(new Uint8Array(n)); for (const x of r) s += c[x % c.length]; return s; }

// Opens (or creates) the signed-in user's world and keeps places + photos live.
export async function openWorld(user, {onPlaces, onMeta, onError}) {
  const {fs, D} = await sdk();
  const uref = fs.doc(D, 'users', user.uid);
  let wid = null;
  const us = await fs.getDoc(uref);
  if (us.exists() && us.data().worldId) {
    const w = await fs.getDoc(fs.doc(D, 'worlds', us.data().worldId)).catch(() => null);
    if (w && w.exists() && (w.data().members || []).includes(user.uid)) wid = w.id;
  }
  if (!wid) {
    const ref = fs.doc(fs.collection(D, 'worlds'));
    await fs.setDoc(ref, {title: 'Nuestro mundo', owner: user.uid, members: [user.uid], created: fs.serverTimestamp()});
    await fs.setDoc(uref, {worldId: ref.id}, {merge: true});
    wid = ref.id;
  }
  return attach(wid, {onPlaces, onMeta, onError, user});
}

// Read-only access for a gift link (no account needed).
export async function openGift(wid, gid) {
  const {fs, D} = await sdk();
  const [w, g, ps, ph] = await Promise.all([
    fs.getDoc(fs.doc(D, 'worlds', wid)), fs.getDoc(fs.doc(D, 'worlds', wid, 'gifts', gid)),
    fs.getDocs(fs.collection(D, 'worlds', wid, 'places')), fs.getDocs(fs.collection(D, 'worlds', wid, 'photos')),
  ]);
  if (!w.exists() || !g.exists()) throw new Error('not found');
  const photos = new Map(ph.docs.map(d => [d.id, d.data().data]));
  return {title: w.data().title, music: w.data().music || null, gift: g.data(),
    places: ps.docs.map(d => ({...d.data(), id: d.id, photoData: photos.get(d.id) || ''}))};
}

function attach(wid, {onPlaces, onMeta, onError, user}) {
  const {fs, D} = F;
  const wref = fs.doc(D, 'worlds', wid), pcol = fs.collection(D, 'worlds', wid, 'places'), phcol = fs.collection(D, 'worlds', wid, 'photos');
  let rows = new Map(), photos = new Map();
  const emit = () => onPlaces([...rows.values()].map(p => ({...p, photoData: photos.get(p.id) || ''})));
  let gotPlaces = false;
  const un = [
    fs.onSnapshot(pcol, s => { rows = new Map(s.docs.map(d => [d.id, {...d.data(), id: d.id}])); gotPlaces = true; emit(); }, onError),
    fs.onSnapshot(phcol, s => { photos = new Map(s.docs.map(d => [d.id, d.data().data])); if (gotPlaces) emit(); }, onError),
    fs.onSnapshot(wref, s => s.exists() && onMeta(s.data()), onError),
  ];
  return {
    wid,
    async savePlace(p, photo) {
      const {photoData, ...rest} = p;
      await fs.setDoc(fs.doc(pcol, p.id), {...rest, hasPhoto: !!(photo !== undefined ? photo : photos.get(p.id))});
      if (photo) await fs.setDoc(fs.doc(phcol, p.id), {data: photo});
      else if (photo === null) await fs.deleteDoc(fs.doc(phcol, p.id)).catch(() => {});
    },
    async deletePlace(p) { await fs.deleteDoc(fs.doc(pcol, p.id)); await fs.deleteDoc(fs.doc(phcol, p.id)).catch(() => {}); },
    async saveMeta(m) { await fs.updateDoc(wref, m); },
    async makeGift(g) {
      const ref = fs.doc(fs.collection(D, 'worlds', wid, 'gifts'));
      await fs.setDoc(ref, {...g, created: fs.serverTimestamp(), by: user.uid});
      await fs.updateDoc(wref, {giftOpen: true, gift: g});
      return wid + '.' + ref.id;
    },
    async invite() { const code = rid(16); await fs.setDoc(fs.doc(D, 'invites', code), {worldId: wid, by: user.uid}); return code; },
    stop() { un.forEach(u => { try { u(); } catch (e) {} }); },
  };
}

// Joins the world behind an invite code and makes it this user's world.
export async function joinWorld(user, code) {
  const {fs, D} = await sdk();
  const inv = await fs.getDoc(fs.doc(D, 'invites', code));
  if (!inv.exists()) throw new Error('invite');
  const wid = inv.data().worldId;
  await fs.updateDoc(fs.doc(D, 'worlds', wid), {members: fs.arrayUnion(user.uid), joinedWith: code}).catch(async e => {
    const w = await fs.getDoc(fs.doc(D, 'worlds', wid)).catch(() => null);
    if (!(w && w.exists() && (w.data().members || []).includes(user.uid))) throw e;
  });
  await fs.setDoc(fs.doc(D, 'users', user.uid), {worldId: wid}, {merge: true});
  return wid;
}
