import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  if ((await prisma.grupoApoio.count()) > 0) return;
  await prisma.grupoApoio.createMany({ data: [
    { nome: 'Alcoólicos Anônimos - Teresina', tipo: 'AA', descricao: 'Reuniões abertas para quem deseja parar de beber.', siteUrl: 'https://aa.org.br', telefone: '(11) 3315-9333' },
    { nome: 'Narcóticos Anônimos - Piauí', tipo: 'NA', descricao: 'Grupo de apoio mútuo para adictos em recuperação.', siteUrl: 'https://na.org.br', telefone: '0800 888 6262' },
    { nome: 'CVV - Centro de Valorização da Vida', tipo: 'CVV', descricao: 'Apoio emocional gratuito 24h por telefone, chat e e-mail.', siteUrl: 'https://cvv.org.br', telefone: '188' },
  ]});
}
main().finally(() => prisma.$disconnect());
