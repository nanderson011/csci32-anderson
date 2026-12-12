import 'reflect-metadata'

import dotenv from 'dotenv'
import Fastify from 'fastify'

import corsPlugin from './plugins/cors'
import prismaPlugin from './plugins/prisma'
import sensiblePlugin from './plugins/sensible'
import characterServicePlugin from './plugins/service-character'
import userServicePlugin from './plugins/user-service'

import { registerGraphQL } from './utils/graphql'

dotenv.config()

const fastify = Fastify({
  logger:
    process.env.NODE_ENV === 'development'
      ? {
          transport: {
            target: 'pino-pretty',
            options: {
              colorize: true,
              translateTime: 'HH:MM:ss Z',
              ignore: 'pid,hostname',
            },
          },
        }
      : true,
})

void fastify.register(corsPlugin)
void fastify.register(prismaPlugin)
void fastify.register(sensiblePlugin)
void fastify.register(characterServicePlugin)
void fastify.register(userServicePlugin)

const start = async () => {
  try {
    await registerGraphQL(fastify)

    await fastify.listen({
      port: Number(process.env.PORT ?? 4000),
      host: '0.0.0.0',
    })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
