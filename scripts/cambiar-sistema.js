// scripts/cambiar-sistema.js
// Script para cambiar entre sistemas (Zeus, Mueblería, Despensa)

const fs = require('fs');
const path = require('path');

const sistemas = {
  zeus: {
    nombre: 'SISTEMA ZEUS DISTRIBUIDORA',
    id: 'zeus-distribuidora',
    packageName: 'sistema-zeus-distribuidora',
    firebaseProject: 'zeus-distribuidora',
    titulo: 'Sistema Zeus Distribuidora'
  },
  muebleria: {
    nombre: 'MUEBLERÍA POSADAS',
    id: 'muebleriaposadas-01',
    packageName: 'muebleriaposadas-client',
    firebaseProject: 'muebleriaposadas-01',
    titulo: 'Mueblería Posadas'
  },
  despensa: {
    nombre: 'NUEVO SISTEMA DE DESPENSA',
    id: 'la-fabrica-1',
    packageName: 'nuevo-sistema-despensa',
    firebaseProject: 'la-fabrica-1',
    titulo: 'Nuevo Sistema de Despensa'
  }
};

function cambiarSistema(sistema) {
  if (!sistemas[sistema]) {
    console.error(`❌ Sistema "${sistema}" no válido. Sistemas disponibles: ${Object.keys(sistemas).join(', ')}`);
    process.exit(1);
  }

  const config = sistemas[sistema];
  
  console.log(`🔄 Cambiando a sistema: ${config.nombre}`);
  
  // Actualizar package.json
  const packagePath = path.join(__dirname, '..', 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
  packageJson.name = config.packageName;
  fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
  
  // Actualizar .firebaserc
  const firebasercPath = path.join(__dirname, '..', '.firebaserc');
  const firebaserc = JSON.parse(fs.readFileSync(firebasercPath, 'utf8'));
  firebaserc.projects.default = config.firebaseProject;
  fs.writeFileSync(firebasercPath, JSON.stringify(firebaserc, null, 2));
  
  // Actualizar public/index.html
  const indexPath = path.join(__dirname, '..', 'public', 'index.html');
  let indexHtml = fs.readFileSync(indexPath, 'utf8');
  indexHtml = indexHtml.replace(
    /<title>.*<\/title>/,
    `<title>${config.titulo}</title>`
  );
  indexHtml = indexHtml.replace(
    /content="Sistema.*Control de inventario, ventas y compras"/,
    `content="${config.titulo} - Control de inventario, ventas y compras"`
  );
  fs.writeFileSync(indexPath, indexHtml);
  
  // Crear .env temporal
  const envContent = `# Variables de entorno para ${config.nombre}
REACT_APP_SISTEMA=${sistema}
REACT_APP_EMPRESA_NOMBRE=${config.nombre}
REACT_APP_EMPRESA_ID=${config.id}
`;
  
  const envPath = path.join(__dirname, '..', '.env');
  fs.writeFileSync(envPath, envContent);
  
  console.log(`✅ Sistema cambiado a: ${config.nombre}`);
  console.log(`📦 Package name: ${config.packageName}`);
  console.log(`🔥 Firebase project: ${config.firebaseProject}`);
  console.log(`🌐 Título: ${config.titulo}`);
  console.log(`\n🚀 Para ejecutar: npm start`);
};

// Obtener sistema desde argumentos de línea de comandos
const sistema = process.argv[2];

if (!sistema) {
  console.log('📋 Sistemas disponibles:');
  Object.entries(sistemas).forEach(([key, config]) => {
    console.log(`  ${key}: ${config.nombre}`);
  });
  console.log('\n💡 Uso: node scripts/cambiar-sistema.js <sistema>');
  console.log('   Ejemplo: node scripts/cambiar-sistema.js zeus');
} else {
  cambiarSistema(sistema);
} 