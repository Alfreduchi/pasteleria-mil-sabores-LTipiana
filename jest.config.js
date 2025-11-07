// ✅ jest.config.js
export default {
  // Usa el entorno del navegador
  testEnvironment: "jsdom",

  // Archivos que Jest ejecutará antes de los tests
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],

  // Configuración para interpretar archivos JS y JSX
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },

  // Extensiones de archivos que Jest debe reconocer
  moduleFileExtensions: ["js", "jsx"],

  // Ignorar transformaciones de dependencias
  transformIgnorePatterns: ["/node_modules/"],

  // Mostrar resultados más detallados en la consola
  verbose: true,
};
