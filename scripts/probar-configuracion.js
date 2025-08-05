// scripts/probar-configuracion.js
// Script para probar la configuración del sistema

const fs = require('fs');
const path = require('path');

function probarConfiguracion() {
  console.log('🔍 Probando configuración del sistema...\n');
  
  // Verificar package.json
  try {
    const packagePath = path.join(__dirname, '..', 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    console.log(`✅ Package.json: ${packageJson.name}`);
  } catch (error) {
    console.log('❌ Error leyendo package.json:', error.message);
  }
  
  // Verificar .firebaserc
  try {
    const firebasercPath = path.join(__dirname, '..', '.firebaserc');
    const firebaserc = JSON.parse(fs.readFileSync(firebasercPath, 'utf8'));
    console.log(`✅ Firebase project: ${firebaserc.projects.default}`);
  } catch (error) {
    console.log('❌ Error leyendo .firebaserc:', error.message);
  }
  
  // Verificar index.html
  try {
    const indexPath = path.join(__dirname, '..', 'public', 'index.html');
    const indexHtml = fs.readFileSync(indexPath, 'utf8');
    const titleMatch = indexHtml.match(/<title>(.*?)<\/title>/);
    if (titleMatch) {
      console.log(`✅ Título: ${titleMatch[1]}`);
    }
  } catch (error) {
    console.log('❌ Error leyendo index.html:', error.message);
  }
  
  // Verificar archivos de configuración
  const configFiles = [
    'src/config/sistemaConfig.js',
    'src/config/empresaConfig.js',
    'src/firebase/config.js'
  ];
  
  configFiles.forEach(file => {
    const filePath = path.join(__dirname, '..', file);
    if (fs.existsSync(filePath)) {
      console.log(`✅ ${file}`);
    } else {
      console.log(`❌ ${file} - No encontrado`);
    }
  });
  
  // Verificar configuraciones específicas
  const specificConfigs = [
    'src/config/empresaConfig-zeus.js',
    'src/config/empresaConfig-muebleria.js',
    'src/config/empresaConfig-despensa.js'
  ];
  
  console.log('\n📋 Configuraciones específicas:');
  specificConfigs.forEach(file => {
    const filePath = path.join(__dirname, '..', file);
    if (fs.existsSync(filePath)) {
      console.log(`✅ ${file}`);
    } else {
      console.log(`❌ ${file} - No encontrado`);
    }
  });
  
  // Verificar configuraciones de Firebase
  const firebaseConfigs = [
    'src/firebase/config-zeus.js',
    'src/firebase/config-muebleria.js',
    'src/firebase/config-despensa.js'
  ];
  
  console.log('\n🔥 Configuraciones de Firebase:');
  firebaseConfigs.forEach(file => {
    const filePath = path.join(__dirname, '..', file);
    if (fs.existsSync(filePath)) {
      console.log(`✅ ${file}`);
    } else {
      console.log(`❌ ${file} - No encontrado`);
    }
  });
  
  console.log('\n🎯 Para cambiar de sistema:');
  console.log('   node scripts/cambiar-sistema.js zeus');
  console.log('   node scripts/cambiar-sistema.js muebleria');
  console.log('   node scripts/cambiar-sistema.js despensa');
  
  console.log('\n🚀 Para ejecutar:');
  console.log('   npm start');
}

probarConfiguracion(); 