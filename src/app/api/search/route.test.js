const { createMocks } = require('node-mocks-http');
const { handler } = require('./route.js');

describe('/api/search', () => {
  test('returns a list of properties', async () => {
    const { req, res } = createMocks({
      method: 'GET',
      query: { "city": 'Toronto', "limit": 2 }
    })

    const response = await handler(req)
    const responseData = await response.json();
    
    expect(response.status).toBe(200);
    expect(responseData.listings.length).toBe(2);
    expect(responseData.listings[0].municipality).toBe('Toronto');
  })
})