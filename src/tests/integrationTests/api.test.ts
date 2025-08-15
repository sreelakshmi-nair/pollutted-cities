import { req } from '../helper';

describe('API testing', (): void => {
    it('API health', async (): Promise<void> => {
        await req.get('/v1/apiHealth').expect(200);
    });
});
