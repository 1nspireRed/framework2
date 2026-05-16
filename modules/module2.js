module.exports = {
   name: 'Module2',
   dependencies: ['Module1'], 

   registerServices(container) {
      console.log(`[${this.name}] Регистрирую службы.`);
      container.register('reportService', (logger) => ({
         generateReport: () => {
            logger.log('Generating report...');
            console.log('Report content: Data from Module2.');
         }
      }), ['logger']); // 'reportService' зависит от 'logger'
   },

   initialize(container) {
      console.log(`[${this.name}] Инициализация завершена.`);
      const logger = container.resolve('logger'); 
      const reportService = container.resolve('reportService'); 

      logger.log('Module2 initialized.');
      reportService.generateReport();
   }
};