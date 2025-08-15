export default class Service {
    apiHealthService = async (): Promise<object> => ({ message: 'Pong' });
}
