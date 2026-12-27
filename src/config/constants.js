// Konfigurasi Firebase & Konstanta Global E-RT Digital (Multi-RT)
    const FIREBASE_CONFIG = {
      apiKey: 'AIzaSyDDg8rm0CjfT1lXynJNnx1MWkqy_BdB46Y',
      authDomain: 'ert-digital-prod.firebaseapp.com',
      databaseURL: 'https://ert-digital-prod-default-rtdb.asia-southeast1.firebasedatabase.app',
      projectId: 'ert-digital-prod',
      storageBucket: 'ert-digital-prod.firebasestorage.app',
      messagingSenderId: '690473425899',
      appId: '1:690473425899:web:96b3f5c4ed07f10d7b57ae'
    };
    const FCM_VAPID_KEY = 'ISI_WEB_PUSH_VAPID_PUBLIC_KEY';

    // Inisialisasi Firebase Compat sekali saja
    if (typeof firebase !== 'undefined' && !firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }

    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const MONTH_KEYS = ['jan', 'feb', 'mar', 'apr', 'mei', 'jun', 'jul', 'agu', 'sep', 'okt', 'nov', 'des'];

window.ERT = window.ERT || {};
Object.assign(window.ERT, { FIREBASE_CONFIG, FCM_VAPID_KEY, MONTHS, MONTH_KEYS });
