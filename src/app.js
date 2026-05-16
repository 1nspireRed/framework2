 const path = require('path');
const DIContainer = require('./diContainer');
const ModuleLoader = require('./moduleLoader');
const DependencyResolver = require('./dependencyResolver');

class Application {
   constructor() {
      this.diContainer = new DIContainer();
      this.moduleLoader = new ModuleLoader(
         path.join(__dirname, '../config/modules.json'),
         path.join(__dirname, '../modules')
      );
      this.moduleDefinitions = new Map(); // Загруженные модули
      this.sortedModuleNames = []; // Порядок запуска
   }

   async start() {
      try {
         console.log('--- Запуск приложения ---');

        
         this.moduleDefinitions = await this.moduleLoader.loadModuleDefinitions();

         
         const resolver = new DependencyResolver(this.moduleDefinitions);
         this.sortedModuleNames = resolver.getSortedModuleNames();

         // регистрация служб
         console.log('\n--- Фаза регистрации служб ---');
         for (const moduleName of this.sortedModuleNames) {
            const module = this.moduleDefinitions.get(moduleName);
            // Модуль может регистрировать свои службы
            module.registerServices(this.diContainer);
         }
         console.log('Фаза регистрации служб завершена.');

         // инициализация модулей
         console.log('\n--- Фаза инициализации модулей ---');
         for (const moduleName of this.sortedModuleNames) {
            const module = this.moduleDefinitions.get(moduleName);
            console.log(`[Application] Инициализирую модуль: '${moduleName}'`);

            // Собираем зависимости для текущего модуля из DI-контейнера
            const moduleDependencies = new Map();
            module.initialize(this.diContainer); // Теперь initialize принимает container
         }
         console.log('Фаза инициализации модулей завершена.');

         console.log('\n--- Приложение успешно запущено ---');

      } 
      catch (error) {
         console.error('\n--- Ошибка при запуске приложения ---');
         console.error(error.message);
         process.exit(1); // Завершаем работу при ошибке
      }
   }
}

// Запускаем приложение
const app = new Application();
app.start();