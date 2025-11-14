const fs = require('fs');

try {
    if (!fs.existsSync('./index.html')) {
        console.error("❌ ERROR: index.html no existe.");
        process.exit(1);
    }

    const content = fs.readFileSync('./index.html', 'utf-8');

    if (content.length === 0) {
        console.error("❌ ERROR: index.html está vacío.");
        process.exit(1);
    }

    console.log("✅ Prueba exitosa: index.html existe y se puede leer.");
} catch (err) {
    console.error("❌ Error al ejecutar la prueba:", err);
    process.exit(1);
}
