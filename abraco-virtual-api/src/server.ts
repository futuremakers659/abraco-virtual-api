import express, { Request, Response } from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3333;

const origensPermitidas = (process.env.CORS_ORIGIN || '*').split(',').map((o) => o.trim());
app.use(cors({ origin: origensPermitidas.includes('*') ? '*' : origensPermitidas }));
app.use(express.json());

// TAREFA API-02: Healthcheck e status do serviço
app.get('/', (req: Request, res: Response) => {
  return res.json({
    app: 'Abraço Virtual API',
    status: 'online',
    versao: '1.0.0',
    descricao: 'Rede Comunitária de Apoio e Recuperação Emocional • UESPI'
  });
});

app.get('/api/status', (req: Request, res: Response) => {
  return res.json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    database: 'PostgreSQL (Prisma)',
    privacidade: 'LGPD compliant (dados sensíveis pseudo-anonimizados)'
  });
});

// TAREFA API-03: Listagem de Grupos de Apoio com filtro opcional (?tipo=AA)
app.get('/api/grupos-apoio', async (req: Request, res: Response) => {
  try {
    const { tipo } = req.query;
    const where = tipo && typeof tipo === 'string' && tipo !== 'TODOS' ? { tipo: tipo.toUpperCase() } : {};
    const grupos = await prisma.grupoApoio.findMany({
      where,
      orderBy: { criadoEm: 'desc' },
    });
    return res.json(grupos);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao listar grupos de apoio.' });
  }
});

// TAREFA API-04: Cadastro de novo grupo de apoio
app.post('/api/grupos-apoio', async (req: Request, res: Response) => {
  try {
    const { nome, tipo, descricao, siteUrl, telefone } = req.body;
    if (!nome || !tipo || !descricao) {
      return res.status(400).json({ error: 'Campos nome, tipo e descricao sao obrigatorios.' });
    }
    const novoGrupo = await prisma.grupoApoio.create({
      data: {
        nome,
        tipo: tipo.toUpperCase(),
        descricao,
        siteUrl: siteUrl || null,
        telefone: telefone || null,
      },
    });
    return res.status(201).json(novoGrupo);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao cadastrar grupo de apoio.' });
  }
});

// TAREFA API-05: Canais de Emergência Imediata (188 CVV, 192 SAMU)
app.get('/api/emergencia', (req: Request, res: Response) => {
  const canais = [
    {
      nome: 'Centro de Valorização da Vida (CVV)',
      telefone: '188',
      tipo: 'Apoio Emocional e Prevenção do Suicídio',
      horario: '24 horas por dia, gratuito',
      site: 'https://cvv.org.br'
    },
    {
      nome: 'SAMU - Atendimento Móvel de Urgência',
      telefone: '192',
      tipo: 'Socorro Médico e Emergência Psiquiátrica',
      horario: '24 horas por dia, gratuito',
      site: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/samu-192'
    },
    {
      nome: 'Alcoólicos Anônimos (AA) do Brasil',
      telefone: '(11) 3315-9333',
      tipo: 'Apoio à Sobriedade e Alcoolismo',
      horario: 'Plantão diário',
      site: 'https://aa.org.br'
    },
    {
      nome: 'Narcóticos Anônimos (NA)',
      telefone: '0800 888 6262',
      tipo: 'Apoio a Adictos em Recuperação',
      horario: 'Linha nacional gratuita',
      site: 'https://na.org.br'
    }
  ];
  return res.json(canais);
});

// TAREFA API-06: Registro diário de humor (saúde mental com privacidade)
app.post('/api/humor', async (req: Request, res: Response) => {
  try {
    const { humor, comentario, nivelEnergia, usuarioAnonimoId } = req.body;
    if (!humor) {
      return res.status(400).json({ error: 'O campo humor e obrigatorio.' });
    }
    const novoRegistro = await prisma.registroHumor.create({
      data: {
        humor: humor.toLowerCase(),
        comentario: comentario || '',
        nivelEnergia: nivelEnergia !== undefined ? Number(nivelEnergia) : 3,
        usuarioAnonimoId: usuarioAnonimoId || 'anonimo',
      },
    });
    return res.status(201).json(novoRegistro);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao registrar humor.' });
  }
});

// TAREFA API-07: Histórico cronológico de humor
app.get('/api/humor', async (req: Request, res: Response) => {
  try {
    const { usuarioAnonimoId } = req.query;
    const where = usuarioAnonimoId && typeof usuarioAnonimoId === 'string'
      ? { usuarioAnonimoId }
      : {};
    const registros = await prisma.registroHumor.findMany({
      where,
      orderBy: { dataRegistro: 'desc' },
      take: 50,
    });
    return res.json(registros);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar historico de humor.' });
  }
});

// TAREFA API-08: Gestão de Contatos de Confiança
app.get('/api/contatos-confianca', async (req: Request, res: Response) => {
  try {
    const { usuarioAnonimoId } = req.query;
    const where = usuarioAnonimoId && typeof usuarioAnonimoId === 'string'
      ? { usuarioAnonimoId }
      : {};
    const contatos = await prisma.contatoConfianca.findMany({
      where,
      orderBy: { criadoEm: 'desc' },
    });
    return res.json(contatos);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao listar contatos de confianca.' });
  }
});

app.post('/api/contatos-confianca', async (req: Request, res: Response) => {
  try {
    const { nome, telefone, parentesco, usuarioAnonimoId } = req.body;
    if (!nome || !telefone) {
      return res.status(400).json({ error: 'Campos nome e telefone sao obrigatorios.' });
    }
    const novoContato = await prisma.contatoConfianca.create({
      data: {
        nome,
        telefone,
        parentesco: parentesco || null,
        usuarioAnonimoId: usuarioAnonimoId || 'anonimo',
      },
    });
    return res.status(201).json(novoContato);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao cadastrar contato de confianca.' });
  }
});

// Exclusão de registros (correção: CRUD completo)
app.delete('/api/humor/:id', async (req: Request, res: Response) => {
  try {
    await prisma.registroHumor.delete({ where: { id: String(req.params.id) } });
    return res.status(204).send();
  } catch {
    return res.status(404).json({ error: 'Registro de humor nao encontrado.' });
  }
});

app.delete('/api/contatos-confianca/:id', async (req: Request, res: Response) => {
  try {
    await prisma.contatoConfianca.delete({ where: { id: String(req.params.id) } });
    return res.status(404).json({ error: 'Contato nao encontrado.' });
  } catch {
    return res.status(404).json({ error: 'Contato nao encontrado.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Abraço Virtual rodando na porta ${PORT}`);
});
