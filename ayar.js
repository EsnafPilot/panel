// Panelin Supabase bağlantısı. "anahtar" boşken panel örnek verilerle çalışır.
// Buraya YALNIZ sb_publishable_... ile başlayan herkese açık anahtar yazılır. Gizli (secret / service_role) anahtar ASLA yazılmaz.
window.PANEL_AYAR = { url: 'https://enxrwgyrqcwgajfcfuxk.supabase.co', anahtar: 'sb_publishable_PiiaUFuzk8GJgWnlBtvR-w_wI97naqe',
  // Webden satış: RevenueCat > Web Purchase Link adresi (https://pay.rev.cat/...). Boşken satın alma kapalıdır. Paket adları RevenueCat'teki paketlerle aynı olmalı.
  odeme: { baglanti: '', paket: { esnaf: { ay: 'esnaf_monthly', yil: 'esnaf_yearly' }, isletme: { ay: 'isletme_monthly', yil: 'isletme_yearly' }, plus: { ay: 'plus_monthly', yil: 'plus_yearly' }, pro: { ay: 'pro_monthly', yil: 'pro_yearly' } } },
};
