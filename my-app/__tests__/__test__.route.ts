import { POST } from "@/app/api/route"

describe('API', () => {
    it('should store a JSON object', async () => {
        // const req = new Request('http://localhost:3000/api', {
        //   method: 'POST',
        //   body: JSON.stringify({ name: 'Test' }),
        // });

        const payload = { description: 'test', amount: 100 };

        await POST(
            new Request('http://localhost:3000/api', {
                method: 'POST',
                body: JSON.stringify(payload),
            }),
        );

        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(201);
    });
})