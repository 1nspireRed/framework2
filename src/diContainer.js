class DIContainer {
   constructor() {
      this.services = new Map();
   }

   // Регистрация службы (factory function или singleton instance)
   register(name, definition, dependencies = []) {
      if (this.services.has(name)) {
         throw new Error(`Service '${name}' already registered.`);
      }
      
      this.services.set(name, { definition, dependencies, instance: null });
   }

   // Получение службы
   resolve(name) {
      const service = this.services.get(name);

      if (!service) {
         throw new Error(`Service '${name}' not found.`);
      }

      // Если это singleton и уже создан, возвращаем его
      if (service.instance) {
         return service.instance;
      }

      // Разрешаем зависимости рекурсивно
      const resolvedDependencies = service.dependencies.map(dep => this.resolve(dep));

      // Создаем инстанс службы, используя definition (фабричную функцию)
      const instance = service.definition(...resolvedDependencies);

      // Сохраняем как singleton
      service.instance = instance;
      return instance;
   }

   // Проверка, зарегистрирована ли служба
   isRegistered(name) {
      return this.services.has(name);
   }

   // Проверка, разрешима ли служба (с учетом зависимостей)
   canResolve(name) {
      const service = this.services.get(name);

      if (!service) return false;

      if (service.dependencies.length === 0) return true;

      return service.dependencies.every(dep => this.canResolve(dep));
   }

   // Сброс контейнера
   clear() {
      this.services.clear();
   }
}

module.exports = DIContainer;