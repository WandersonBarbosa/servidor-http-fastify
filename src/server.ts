import Fastify from 'Fastify'
import { Server } from "socket.io";
import { fastifyCors } from '@fastify/cors';
import { serializerCompiler, validatorCompiler,type ZodTypeProvider, } from 'fastify-type-provider-zod'
import { sql } from './db/connection.ts'
import { env }  from './env.ts'


const app = Fastify().withTypeProvider<ZodTypeProvider>()


app.register(fastifyCors,{
    origin:'*'
})


app.setSerializerCompiler(serializerCompiler)
app.setValidatorCompiler(validatorCompiler)


app.get('/health', async (request, reply) => {
  return { 
    status: 'ok', 
    timestamp: new Date().toISOString(),
  }
})

app.get('/', async (request, reply) => {
  return { 
    message: 'Minha EBD Management System API',
    version: '1.0.0',
    documentation: '/docs',
  }
})


app.setNotFoundHandler((request, reply) => {
  reply.status(404).send({
    success: false,
    message: 'Endpoint não encontrado',
  })
})


app.listen({port: env.PORT , host: env.HOST }).then(()=>{
    console.log(`\\n🚀 EBD Management System API`);
})