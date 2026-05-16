module.exports = {
    name: 'Module1',
    dependencies: [],


registerServices(container) {
    console.log(`[${this.name}] Регистрирую службы.`);
    container.register('logger', () => ({
        log: (message) => console.log(`[Logger from Module1] ${message}`)
    }));
},

initialize(container) {
    console.log(`[${this.name}] initialized`);
    const logger = container.resolve('logger');
    logger.log('Module1 initialized and registered its logger service');
}

};