-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Department" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "x" INTEGER DEFAULT 0,
    "y" INTEGER DEFAULT 0,
    "width" INTEGER DEFAULT 100,
    "height" INTEGER DEFAULT 100,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Department" ("code", "createdAt", "height", "id", "name", "updatedAt", "width", "x", "y") SELECT "code", "createdAt", "height", "id", "name", "updatedAt", "width", "x", "y" FROM "Department";
DROP TABLE "Department";
ALTER TABLE "new_Department" RENAME TO "Department";
CREATE UNIQUE INDEX "Department_code_key" ON "Department"("code");
CREATE TABLE "new_Employee" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "position" TEXT DEFAULT '员工',
    "status" TEXT NOT NULL DEFAULT 'active',
    "departmentId" TEXT,
    "workstationId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Employee_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "Department" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Employee_workstationId_fkey" FOREIGN KEY ("workstationId") REFERENCES "Workstation" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Employee" ("createdAt", "departmentId", "id", "name", "position", "status", "updatedAt", "workstationId") SELECT "createdAt", "departmentId", "id", "name", "position", "status", "updatedAt", "workstationId" FROM "Employee";
DROP TABLE "Employee";
ALTER TABLE "new_Employee" RENAME TO "Employee";
CREATE UNIQUE INDEX "Employee_workstationId_key" ON "Employee"("workstationId");
CREATE TABLE "new_Workstation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'vacant',
    "departmentId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Workstation_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "Department" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Workstation" ("code", "createdAt", "departmentId", "id", "status", "updatedAt") SELECT "code", "createdAt", "departmentId", "id", "status", "updatedAt" FROM "Workstation";
DROP TABLE "Workstation";
ALTER TABLE "new_Workstation" RENAME TO "Workstation";
CREATE UNIQUE INDEX "Workstation_code_key" ON "Workstation"("code");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
