-- CreateTable
CREATE TABLE "ContatoConfianca" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "parentesco" TEXT,
    "usuarioAnonimoId" TEXT NOT NULL DEFAULT 'anonimo',
    "criadoEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_RegistroHumor" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "humor" TEXT NOT NULL,
    "comentario" TEXT NOT NULL,
    "nivelEnergia" INTEGER NOT NULL DEFAULT 3,
    "usuarioAnonimoId" TEXT NOT NULL DEFAULT 'anonimo',
    "dataRegistro" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_RegistroHumor" ("comentario", "dataRegistro", "humor", "id") SELECT "comentario", "dataRegistro", "humor", "id" FROM "RegistroHumor";
DROP TABLE "RegistroHumor";
ALTER TABLE "new_RegistroHumor" RENAME TO "RegistroHumor";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
