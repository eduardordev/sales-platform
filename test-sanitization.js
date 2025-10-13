// Test script para verificar la sanitización de nombres
const { validateAndSanitizeInput } = require('./frontend/src/lib/security.ts');

// Casos de prueba
const testCases = [
  "Juan Pérez",           // Nombre con espacio
  "María José",          // Nombre con espacio y acento
  "Jean-Pierre",         // Nombre con guión
  "O'Connor",            // Nombre con apostrofe
  "José María",          // Nombre con espacios y acentos
  "Mary Jane",           // Nombre con espacio
  "Jean-Claude",         // Nombre con guión
  "D'Angelo",           // Nombre con apostrofe
  "José María",          // Nombre con espacios y acentos
];

console.log("Probando sanitización de nombres:");
testCases.forEach(name => {
  const result = validateAndSanitizeInput(name, 'name');
  console.log(`Input: "${name}" -> Output: "${result.sanitized}" -> Valid: ${result.isValid}`);
});
