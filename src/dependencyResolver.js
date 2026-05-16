class DependencyResolver {
   constructor(moduleDefinitions) {
      this.moduleDefinitions = moduleDefinitions;
      this.graph = new Map(); // Graph: moduleName -> [dependencies]
   }

   buildGraph() {
      for (const [moduleName, definition] of this.moduleDefinitions.entries()) {
         this.graph.set(moduleName, definition.dependencies);
      }
      console.log('[DependencyResolver] Граф зависимостей построен:', this.graph);
   }

   // Проверка на отсутствующие модули
   checkMissingModules() {
      for (const [moduleName, dependencies] of this.graph.entries()) {
         for (const dep of dependencies) {
            if (!this.moduleDefinitions.has(dep)) {
               throw new Error(`Missing module error: Module '${moduleName}' depends on '${dep}', but '${dep}' is not found.`);
            }
         }
      }
   }

   // Топологическая сортировка (обнаружение циклов)
   getSortedModuleNames() {
      this.buildGraph();
      this.checkMissingModules();

      const sorted = [];
      const visited = new Set();
      const recursionStack = new Set();

      const dfs = (moduleName) => {
         visited.add(moduleName);
         recursionStack.add(moduleName);

         const dependencies = this.graph.get(moduleName);
         if (dependencies) {
            for (const dep of dependencies) {
               if (!visited.has(dep)) {
                  dfs(dep);
               } 
               else if (recursionStack.has(dep)) {
                  throw new Error(`Circular dependency error: Module '${moduleName}' depends on '${dep}', which creates a cycle.`);
               }
            }
         }

         recursionStack.delete(moduleName);
         sorted.push(moduleName);
      };

      // Запускаем DFS для всех модулей
      for (const moduleName of this.moduleDefinitions.keys()) {
         if (!visited.has(moduleName)) {
            dfs(moduleName);
         }
      }

      console.log('[DependencyResolver] Порядок запуска модулей:', sorted);
      return sorted;
   }
}

module.exports = DependencyResolver;