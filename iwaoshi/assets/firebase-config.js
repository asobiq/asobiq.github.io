/* ============================================================
   Firebase Web設定（デイリー・タイムランキング用）
   ------------------------------------------------------------
   Firebaseコンソール（iwaoshi プロジェクト）
     → プロジェクトの設定 → マイアプリ → ウェブアプリ → 「構成(Config)」
   に表示される firebaseConfig の値を、下に貼ってください。

   ※この値は「秘密」ではありません（クライアントに公開される前提の値）。
     実際のアクセス制御は Firestore セキュリティルール + App Check で行います。
   ※未設定（下が空のまま）の場合、デイリーランキングは自動的に無効化され、
     ゲームは通常どおり遊べます（Web公開版・未設定時も安全）。
   ============================================================ */
window.FIREBASE_CONFIG = {
    apiKey: "AIzaSyA50vA1iDerXBIOrl5n0PKRxEKm9innEqI",
    authDomain: "iwaoshi-a6c35.firebaseapp.com",
    projectId: "iwaoshi-a6c35",
    storageBucket: "iwaoshi-a6c35.firebasestorage.app",
    messagingSenderId: "92203111045",
    appId: "1:92203111045:web:cc5cf71f523a6e3f134fec",
    measurementId: "G-9L2HHHTBJL"
  // measurementId: ""   // Analyticsを有効にした場合のみ（任意）
};
