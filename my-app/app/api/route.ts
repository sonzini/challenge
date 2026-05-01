let store = [];

export const POST = async(request: Request) => {
    try {
        const res = await request.json()

        store.push(res)

        return Response.json({ status: 'ok' })
    } catch (e) {
        console.log(e)
        Response.json({ error: e})
    }
}

export const GET = async() => {
    return Response.json({ store });
}

