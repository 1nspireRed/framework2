const path = require('path');
const fs = require('fs');

class ModuleLoader {
   constructor(modulesConfigPath, modulesDir) {
      this.modulesConfigPath = modulesConfigPath;
      this.modulesDir = modulesDir;
      this.moduleDefinitions = new Map(); // Хранит сырые определения модулей
   }

   async loadModuleDefinitions() {
      console.log(`[ModuleLoader] Загружаю конфигурацию модулей из: ${this.modulesConfigPath}`);
      const config = JSON.parse(fs.readFileSync(this.modulesConfigPath, 'utf8'));

      console.log(`[ModuleLoader] Загружаю файлы модулей из: ${this.modulesDir}`);
      for (const moduleInfo of config) {
         const modulePath = path.join(this.modulesDir, moduleInfo.path);
         try {
            // Используем dynamic import() для асинхронной загрузки,
            // либо require() для синхронной. Для простоты будем использовать require()
            const moduleDefinition = require(modulePath);

            if (!moduleDefinition.name || !Array.isArray(moduleDefinition.dependencies) ||
               typeof moduleDefinition.registerServices !== 'function' ||
               typeof moduleDefinition.initialize !== 'function') {
               
                  throw new Error(`Module ${moduleInfo.name} from ${modulePath} does not conform to the contract.`);
            }

            this.moduleDefinitions.set(moduleDefinition.name, moduleDefinition);
            console.log(`[ModuleLoader] Модуль '${moduleDefinition.name}' успешно загружен.`);
         } 
         catch (error) {
            throw new Error(`Failed to load module '${moduleInfo.name}' from '${modulePath}': ${error.message}`);
         }
      }
      return this.moduleDefinitions;
   }
}

module.exports = ModuleLoader;