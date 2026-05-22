const hozirgiVaqt = () => {
    const sana = new Date();
    
    // O'zbekiston formati bo'yicha sanani olish
    const variantlar = { year: 'numeric', month: 'long', day: 'numeric' };
    return sana.toLocaleDateString('uz-UZ', variantlar);
};

console.log("Bugun:", hozirgiVaqt()); // Natija: Bugun: 22-may, 2026-yil