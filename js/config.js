/* ═══════════════════════════════════════════════════════════
   CONFIG.JS — SEMUA YANG PERLU KAMU UBAH ADA DI SINI ❤️
   Ganti nama, tanggal, cerita, foto, dan pesan sesuai kisah kalian.
   Tidak perlu mengubah file lain.
   ═══════════════════════════════════════════════════════════ */

window.CONFIG = {

  /* ── Nama ── */
  partnerName: "naura",          // nama pacar kamu
  yourName: "cowo kesayangan",                // nama kamu

  /* ── Tanggal jadian (format: YYYY-MM-DDTHH:MM:SS) ──
     Kalau tanggalnya di masa depan, penghitung otomatis
     berubah menjadi hitung mundur menuju hari itu. */
  startDate: "2026-12-11T21:00:00",

  /* ── Hero: kalimat yang diketik bergantian ── */
  heroPhrases: [
    "aku punya sesuatu buat kamu…",
    "dibuat dari malam-malam yang kangen kamu.",
    "setiap animasinya, deg-degan aku.",
    "semoga kamu suka ya, semestaku. ❤️",
  ],

  /* ── Cerita Kita: timeline (tambah / kurangi sesuka hati) ── */
  milestones: [
    { date: "04 Des 2026", emoji: "🌱", title: "Pertama kali kita kenal",
      text: "hari di mana dunia aku berubah pelan-pelan." },
    { date: "06 Des 2026", emoji: "💬", title: "Pertama kali kamu ngajak call",
      text: "[06/12, 18:24] princess: coba call biar lebih jelas" },
    { date: "06 Des 2026", emoji: "📞", title: "pertama kali kita ngobrol di call",
      text: "aku gugup banget dan ngga tau mau ngomong apa awalnya, tapi akhirnya kita bisa ngobrol lancar juga." },
    { date: "25 Des 2026", emoji: "💖", title: "hampir setengah bulan kita",
      text: "14 hari, ribuan tawa, beberapa air mata, dan ngga ada satu pun penyesalan." },
    { date: "hari ini", emoji: "✨", title: "Halaman ini",
      text: "aku bikin ini diam-diam, sambil senyum sendiri mikirin reaksi kamu nanti." },
  ],

  /* ── Foto ──
     Bawaan: 6 ilustrasi kenangan romantis (1.svg … 6.svg) supaya
     galeri langsung tampil cantik. Untuk pakai foto ASLI kalian:
       1. Salin foto ke folder  assets/photos/  (mis. foto1.jpg)
       2. Ganti nilai "src" di bawah, mis. "assets/photos/foto1.jpg"
     Kalau file yang ditunjuk belum ada, bingkai otomatis menampilkan
     placeholder hati yang manis — jadi tidak akan error. */
  photos: [
    { src: "assets/photos/1.jpg", caption: "cantik" },
    { src: "assets/photos/2.jpg", caption: "baik" },
    { src: "assets/photos/3.jpg", caption: "perhatian" },
    { src: "assets/photos/4.jpg", caption: "pinter" },
    { src: "assets/photos/5.jpg", caption: "lucu" },
    { src: "assets/photos/6.jpg", caption: "pokoknya semua muanyaa" },
  ],

  /* ── Kartu alasan: depan pertanyaan, belakang jawaban ── */
  reasons: [
    { front: "kenapa aku sayang kamu?", back: "karena kamu rumah. tempat semua cape aku pulang dan sembuh." },
    { front: "hal kecil favorit aku?", back: "aku suka yapping kamu, aku suka kamu cerita banyak hal ke aku" },
    { front: "kapan aku sadar?", back: "waktu kamu ingat hal kecil yang bahkan aku sendiri lupa pernah cerita." },
    { front: "yang bikin aku tenang?", back: "suara kamu bilang 'hati-hati ya'. sesederhana itu, sepenting itu." },
    { front: "salau kamu lagi bad mood?", back: "tetap sayang. bad mood kamu ngga mengurangi apa pun, malah bikin aku pengen peluk." },
    { front: "sampai kapan?", back: "sampai kata 'selamanya' kehabisan makna. lalu kita cari kata yang lebih panjang." },
  ],

  /* ── Surat cinta ── */
  letter: {
    greeting: "Untuk kamu, yang lagi baca ini pelan-pelan,",
    paragraphs: [
      "aku ngga pernah pandai merangkai kata secara langsung. jadi aku tulis di sini, di tempat yang bisa kamu buka kapan pun kamu butuh diingatkan: kamu dicintai, sebesar itu.",
      "terima kasih sudah sabar sama aku yang kadang berisik, kadang diam, tapi selalu milih kamu. terima kasih sudah bikin hal-hal biasa terasa seperti bagian terbaik dari hari aku.",
      "aku ngga janji semuanya akan selalu mudah. tapi aku janji, apa pun yang datang, kamu ngga akan menghadapinya sendirian. tanganku selalu di sini, tinggal kamu genggam.",
    ],
    signature: "— aku, yang selalu pulang ke kamu",
  },

  /* ── Pesan acak saat tombol kangen ditekan ── */
  sweetMessages: [
    "aku juga kangen. Lebih. 🥺",
    "coba pegang dada kiri kamu… itu aku, lagi deg-degan. 💓",
    "Kangen kamu itu kayak napas — ngga bisa berhenti. 🌙",
    "kalau kangen bisa ditukar poin, aku udah jadi miliarder. ✨",
    "Peluk virtual dikirim! 🤗 (versi aslinya menyusul)",
    "kamu tahu ngga? aku senyum sendiri tiap ingat kamu. 😊",
    "jarak cuma angka. kangen aku ngga terbatas. ❤️",
    "satu hari nanti, semua kangen ini kita bayar tunai pakai pelukan. 🤍",
  ],

  /* ── Kupon cinta (gosok untuk membuka) ── */
  coupons: [
    { emoji: "🤗", title: "Kupon Peluk", desc: "Pelukan 5 menit, tanpa batas waktu, bisa diperpanjang." },
    { emoji: "🎬", title: "Kupon Film", desc: "Nonton film pilihan kamu, aku ngga boleh ngeluh sedetik pun." },
    { emoji: "🍦", title: "Kupon Jajan", desc: "Satu hari penuh jajan apa pun yang kamu mau. aku yang bayar." },
  ],

  /* ── Pertanyaan terakhir ── */
  promise: {
    question: "mau ngga, nemenin aku terus?",
    yesText: "mau! 💖",
    noText: "ngga 😜",
    successTitle: "YEAY! 🎉",
    successMessage: "aku janji bakal jaga kamu, bikin kamu ketawa, dan milih kamu — setiap hari, bahkan di hari yang sulit. Makasih udah jadi rumah aku. ❤️",
  },
};