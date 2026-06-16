require('dotenv').config({ path: '.env.local' })
const { PrismaClient } = require('@prisma/client')
const p = new PrismaClient({ log: ['error', 'warn', 'info'] })
async function main() {
  try {
    const r = await Promise.race([
      p.project.count(),
      new Promise((_, reject) => setTimeout(() => reject(new Error('TIMEOUT after 10s')), 10000))
    ])
    console.log('SUCCESS count:', r)
  } catch(e) {
    console.error('FAIL:', e.message.substring(0, 400))
  }
}
main()
