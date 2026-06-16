const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
async function main() {
  try {
    const count = await prisma.project.count()
    console.log('Connected! Project count:', count)
  } catch(e) {
    console.error('Error:', e.message.substring(0, 300))
  } finally {
    await prisma.disconnect()
  }
}
main()
