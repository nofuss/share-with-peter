const {Core} = require('@adobe/aio-sdk')
const libDb = require('@adobe/aio-lib-db')
const {HTTP_OK, HTTP_INTERNAL_ERROR} = require('../../lib/http')

async function main(params) {
    const logger = Core.Logger('todo-list', {level: params.LOG_LEVEL || 'info'})
    let client
    try {
        const db = await libDb.init()
        // const db = await libDb.init({region: "emea"})
        client = await db.connect()
        const collection = client.collection('toys')
        const list = await collection
            .find({})
            .toArray()
        return {
            statusCode: HTTP_OK,
            body: list
        }
    } catch (error) {
        logger.error(error)
        return {
            statusCode: HTTP_INTERNAL_ERROR,
            body: error.message
        }
    } finally {
        if (client) {
            await client.close()
        }
    }
}

exports.main = main
