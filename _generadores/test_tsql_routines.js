// Pruebas del motor para procedimientos/funciones/ALTER TABLE en T-SQL (CLAUDE.md §0).
const fs = require("fs"), vm = require("vm");
const ctx = { window: {}, console }; ctx.window = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("../_fuente-assets/datos.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync("../_fuente-assets/motor-sql.js", "utf8"), ctx);
const SQL = ctx.SQLMini, DB = ctx.AUTOPRISMA;
let pass = 0, fail = 0;
function t(name, fn) { try { const r = fn(); if (r === true) { pass++; } else { fail++; console.log("FAIL", name, r); } } catch (e) { fail++; console.log("FAIL(exc)", name, e.message); } }
function expectErr(name, sql, re) { t(name, () => { const db = SQL.cloneDB(DB); try { SQL.executeScript(sql, db); return "no lanzó error"; } catch (e) { return re.test(e.message) ? true : "msg: " + e.message; } }); }
const fresh = () => SQL.cloneDB(DB);

t("proc IN con EXEC", () => { const db = fresh();
  const r = SQL.executeScript("CREATE PROCEDURE sp_disp @id_sucursal INT AS BEGIN SELECT marca, modelo FROM vehiculos WHERE id_sucursal = @id_sucursal AND disponible = 1; END; EXEC sp_disp 1;", db);
  return r.call && r.resultSet.rows.length > 0 ? true : JSON.stringify(r); });
t("proc IN, EXEC con parámetro nombrado", () => { const db = fresh();
  const r = SQL.executeScript("CREATE PROCEDURE sp_disp @id_sucursal INT AS BEGIN SELECT marca FROM vehiculos WHERE id_sucursal = @ID_SUCURSAL; END; EXEC sp_disp @id_sucursal = 1;", db); return r.resultSet.rows.length > 0 ? true : "vacío"; });
t("proc sin BEGIN/END", () => { const db = fresh();
  const r = SQL.executeScript("CREATE PROCEDURE sp_todos AS SELECT marca FROM vehiculos; EXEC sp_todos;", db); return r.resultSet.rows.length === 8 ? true : r.resultSet.rows.length; });
t("proc OUTPUT + DECLARE + SELECT @var", () => { const db = fresh();
  const r = SQL.executeScript("CREATE PROCEDURE sp_precio @id_vehiculo INT, @precio DECIMAL(10,2) OUTPUT AS BEGIN SET @precio = (SELECT precio FROM vehiculos WHERE id_vehiculo = @id_vehiculo); END; DECLARE @p DECIMAL(10,2); EXEC sp_precio 3, @p OUTPUT; SELECT @p AS precio;", db);
  const exp = SQL.executeSelect("SELECT precio FROM vehiculos WHERE id_vehiculo = 3", fresh()).rows[0][0];
  return r.rows[0][0] === exp && r.columns[0] === "precio" ? true : JSON.stringify(r) + " esperado " + exp; });
t("EXEC devuelve outParams", () => { const db = fresh();
  const r = SQL.executeScript("CREATE PROCEDURE sp_n @n INT OUTPUT AS BEGIN SET @n = (SELECT COUNT(*) FROM vehiculos); END; DECLARE @x INT; EXEC sp_n @n = @x OUTPUT;", db);
  return r.outParams["@n"] === 8 ? true : JSON.stringify(r.outParams); });
t("función escalar dbo.", () => { const db = fresh();
  SQL.executeScript("CREATE FUNCTION dbo.fn_iva (@precio DECIMAL(10,2)) RETURNS DECIMAL(10,2) AS BEGIN RETURN @precio * 1.16; END;", db);
  const r = SQL.executeScript("SELECT dbo.fn_iva(100000) AS total;", db); return Math.abs(r.rows[0][0] - 116000) < 0.01 ? true : JSON.stringify(r); });
t("función en SELECT con FROM", () => { const db = fresh();
  SQL.executeScript("CREATE FUNCTION dbo.fn_desc (@p DECIMAL(10,2)) RETURNS DECIMAL(10,2) AS BEGIN RETURN @p * 0.9; END;", db);
  const r = SQL.executeScript("SELECT marca, dbo.fn_desc(precio) AS precio_desc FROM vehiculos;", db); return r.rows.length === 8 ? true : r.rows.length; });
t("función con subconsulta RETURN", () => { const db = fresh();
  SQL.executeScript("CREATE FUNCTION dbo.fn_marca (@id INT) RETURNS VARCHAR(40) AS BEGIN RETURN (SELECT marca FROM vehiculos WHERE id_vehiculo = @id); END;", db);
  const r = SQL.executeScript("SELECT dbo.fn_marca(1) AS m;", db); return typeof r.rows[0][0] === "string" ? true : JSON.stringify(r); });
t("DROP PROCEDURE/FUNCTION", () => { const db = fresh();
  SQL.executeScript("CREATE PROCEDURE sp_a AS SELECT 1;", db); SQL.executeScript("DROP PROCEDURE sp_a;", db);
  SQL.executeScript("CREATE FUNCTION dbo.f (@a INT) RETURNS INT AS BEGIN RETURN @a; END;", db); SQL.executeScript("DROP FUNCTION dbo.f;", db); return true; });
// MySQL debe rechazarse
expectErr("CALL rechazado", "CREATE PROCEDURE sp_a AS SELECT 1; CALL sp_a();", /MySQL.*EXEC/);
expectErr("IN p_x rechazado", "CREATE PROCEDURE sp_a (IN p_id INT) BEGIN SELECT 1; END;", /empieza con @/);
expectErr("OUT p_x rechazado", "CREATE PROCEDURE sp_a (p_id INT, OUT p_t INT) BEGIN SELECT 1; END;", /empieza con @/);
expectErr("sin AS rechazado", "CREATE PROCEDURE sp_a @id INT BEGIN SELECT 1; END;", /AS/);
expectErr("OUTPUT sin variable", "CREATE PROCEDURE sp_n @n INT OUTPUT AS BEGIN SET @n = 1; END; EXEC sp_n 5;", /salida/);
expectErr("variable no declarada", "CREATE PROCEDURE sp_n @n INT OUTPUT AS BEGIN SET @n = 1; END; EXEC sp_n @z OUTPUT;", /declarar/);
expectErr("ADD COLUMN rechazado", "ALTER TABLE clientes ADD COLUMN telefono VARCHAR(15);", /no se escribe la palabra COLUMN/);
expectErr("MODIFY rechazado", "ALTER TABLE clientes MODIFY COLUMN nombre VARCHAR(100);", /MODIFY no existe en SQL Server/);
expectErr("ALTER sin COLUMN", "ALTER TABLE clientes ALTER nombre VARCHAR(100);", /COLUMN es obligatoria/);
expectErr("DROP sin COLUMN", "ALTER TABLE clientes DROP telefono;", /COLUMN es obligatoria/);
t("ADD / ALTER COLUMN / DROP COLUMN T-SQL", () => { const db = fresh();
  SQL.executeScript("ALTER TABLE clientes ADD telefono VARCHAR(15); ALTER TABLE clientes ALTER COLUMN telefono VARCHAR(20); ALTER TABLE clientes DROP COLUMN telefono;", db); return true; });
t("comentarios -- y /* */", () => { const db = fresh();
  const r = SQL.executeScript("-- crea el proc\nCREATE PROCEDURE sp_c AS BEGIN /* cuerpo */ SELECT 1 AS uno; -- fin\nEND;\nEXEC sp_c;", db); return r.resultSet.rows[0][0] === 1 ? true : JSON.stringify(r); });
t("comentario con texto entre comillas intacto", () => { const db = fresh();
  const r = SQL.executeScript("SELECT '--no es comentario' AS x;", db); return r.rows[0][0] === "--no es comentario" ? true : JSON.stringify(r); });
t("cuerpo vacío con comentario falla al ejecutar", () => { const db = fresh();
  try { SQL.executeScript("CREATE PROCEDURE sp_v @a INT AS BEGIN -- TODO\nEND; EXEC sp_v 1;", db); return "no falló"; } catch (e) { return /ninguna sentencia/.test(e.message) ? true : e.message; } });
expectErr("LIMIT rechazado", "SELECT marca FROM vehiculos ORDER BY precio DESC LIMIT 3;", /usa TOP/);
t("TOP n y TOP (n)", () => { const db = fresh(); const a = SQL.executeScript("SELECT TOP 3 marca FROM vehiculos ORDER BY precio DESC;", db); const b = SQL.executeScript("SELECT TOP (3) marca FROM vehiculos ORDER BY precio DESC;", db); return a.rows.length === 3 && b.rows.length === 3 ? true : "TOP"; });
// Regresión de todo lo anterior
t("regresión SELECT/JOIN/GROUP/TOP", () => { const db = fresh();
  const r = SQL.executeScript("SELECT TOP 2 v.marca, s.nombre FROM vehiculos v INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal ORDER BY v.precio DESC;", db); return r.rows.length === 2 ? true : r.rows.length; });
t("regresión DML/DDL", () => { const db = fresh();
  SQL.executeScript("CREATE TABLE t1 (id INT PRIMARY KEY, n VARCHAR(10) NOT NULL); INSERT INTO t1 VALUES (1,'a'); UPDATE t1 SET n='b' WHERE id=1; DELETE FROM t1 WHERE id=1; DROP TABLE t1;", db); return true; });
console.log(pass + " ok, " + fail + " fallos"); process.exit(fail ? 1 : 0);
