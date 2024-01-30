const { createMocks } = require('node-mocks-http');
const { handler } = require('./route.ts');

describe('/api/listing/[mlnum]', () => {
  test('returns a single property', async () => {
    const { req, res } = createMocks({
      method: 'GET',
      params: { "mlnum": 'W8027192' }
    })

    const response = await handler(req, {params: {"mlnum": "W8027192"}})
    const responseData = await response.json();
    expect(response.status).toBe(200);
    expect(responseData.listing.ml_num).toBe('W8027192');
  })
})