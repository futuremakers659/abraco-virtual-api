CREATE TABLE "GrupoApoio" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "siteUrl" TEXT,
    "telefone" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "GrupoApoio_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "RegistroHumor" (
    "id" TEXT NOT NULL,
    "humor" TEXT NOT NULL,
    "comentario" TEXT NOT NULL,
    "nivelEnergia" INTEGER NOT NULL DEFAULT 3,
    "usuarioAnonimoId" TEXT NOT NULL DEFAULT 'anonimo',
    "dataRegistro" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RegistroHumor_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "ContatoConfianca" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "parentesco" TEXT,
    "usuarioAnonimoId" TEXT NOT NULL DEFAULT 'anonimo',
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ContatoConfianca_pkey" PRIMARY KEY ("id")
);
