// config.js - إعدادات مشروع سؤال (soal-51e0b) لـ GitHub Pages
export const firebaseConfig = {
  apiKey: "AIzaSyDn9xS_DzYl_26zEcGZQd6G47XcT0M2a6w",
  authDomain: "soal-51e0b.firebaseapp.com",
  projectId: "soal-51e0b",
  storageBucket: "soal-51e0b.firebasestorage.app",
  messagingSenderId: "480572763159",
  appId: "1:480572763159:web:18f3d4424519da095fc052",
  measurementId: "G-V2NSS9GXX8"
};

export const ADMIN_UID = "Mxxd2B9ayIV7IrejUpEPX28EpEl1";

export const DEFAULT_GAME_ECONOMY = {
  entryFee: 50,          // رسوم الدخول الافتراضية (50 عملة)
  winPrize: 100,         // جائزة الفوز الافتراضية (100 عملة)
  questionReward: 5,     // مكافأة الإجابة الصحيحة (5 عملات لكل سؤال)
  quizWinBonus: 15,      // مكافأة الفوز في جولة الأسئلة (15 عملة)
  questionsCount: 7,     // عدد الأسئلة في نمط جواب
  maxTeamMembers: 100,   // الحد الأقصى لأعضاء الفريق
  maxTeamMessages: 100,  // الحد الأقصى لرسائل الفريق قبل حذف الأقدم
  nameChangeDays: 7      // المدة المسموحة لتغيير الاسم (كل 7 أيام)
};
