module.exports = {
   name: 'Module3',
   dependencies: ['Module2'], 

   registerServices(container) {
      console.log(`[${this.name}] Регистрирую службы.`);
      container.register('validationService', (logger) => ({
         validate: (data) => {
            logger.log(`Validating data: ${data}`);
            const isValid = data && data.length > 0;

            console.log(`Validation result: ${isValid ? 'Valid' : 'Invalid'}`);
            return isValid;
         }
      }), ['logger']); // validationService зависит от logger
   },

   initialize(container) {
      console.log(`[${this.name}] Инициализация завершена.`);
      const logger = container.resolve('logger');
      const validationService = container.resolve('validationService');
      
      logger.log('Module3 initialized.');
      validationService.validate('some data');
   }
};