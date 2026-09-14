/* Escenario base del curso: Concesionaria "AutoPrisma". */
(function (global) {
  const schema = {
    sucursales: ["id_sucursal", "nombre", "ciudad"],
    empleados: ["id_empleado", "nombre", "puesto", "id_sucursal", "comision_pct"],
    clientes: ["id_cliente", "nombre", "ciudad", "email"],
    vehiculos: ["id_vehiculo", "marca", "modelo", "anio", "precio", "id_sucursal", "disponible"],
    ventas: ["id_venta", "id_vehiculo", "id_cliente", "id_empleado", "fecha", "precio_venta"],
  };
  const data = {
    sucursales: [
      { id_sucursal: 1, nombre: "AutoPrisma Centro", ciudad: "Guatemala" },
      { id_sucursal: 2, nombre: "AutoPrisma Norte", ciudad: "Quetzaltenango" },
      { id_sucursal: 3, nombre: "AutoPrisma Sur", ciudad: "Escuintla" },
    ],
    empleados: [
      { id_empleado: 1, nombre: "Ana López", puesto: "Vendedor", id_sucursal: 1, comision_pct: 4.0 },
      { id_empleado: 2, nombre: "Bruno Díaz", puesto: "Vendedor", id_sucursal: 1, comision_pct: 3.5 },
      { id_empleado: 3, nombre: "Carla Ruiz", puesto: "Vendedor", id_sucursal: 2, comision_pct: 5.0 },
      { id_empleado: 4, nombre: "Diego Mena", puesto: "Gerente", id_sucursal: 2, comision_pct: 2.0 },
      { id_empleado: 5, nombre: "Elsa Peña", puesto: "Vendedor", id_sucursal: 3, comision_pct: 4.5 },
      { id_empleado: 6, nombre: "Frank Soto", puesto: "Vendedor", id_sucursal: 1, comision_pct: 3.0 },
    ],
    clientes: [
      { id_cliente: 1, nombre: "María Gómez", ciudad: "Guatemala", email: "maria@correo.com" },
      { id_cliente: 2, nombre: "Luis Toc", ciudad: "Mixco", email: "luis@correo.com" },
      { id_cliente: 3, nombre: "Sara Cano", ciudad: "Quetzaltenango", email: "sara@correo.com" },
      { id_cliente: 4, nombre: "Iván Roca", ciudad: "Escuintla", email: null },
      { id_cliente: 5, nombre: "Nora Vela", ciudad: "Guatemala", email: "nora@correo.com" },
    ],
    vehiculos: [
      { id_vehiculo: 1, marca: "Toyota", modelo: "Corolla", anio: 2022, precio: 145000, id_sucursal: 1, disponible: 0 },
      { id_vehiculo: 2, marca: "Toyota", modelo: "Hilux", anio: 2023, precio: 280000, id_sucursal: 1, disponible: 1 },
      { id_vehiculo: 3, marca: "Honda", modelo: "Civic", anio: 2021, precio: 150000, id_sucursal: 2, disponible: 0 },
      { id_vehiculo: 4, marca: "Honda", modelo: "CR-V", anio: 2023, precio: 245000, id_sucursal: 2, disponible: 1 },
      { id_vehiculo: 5, marca: "Kia", modelo: "Sportage", anio: 2022, precio: 210000, id_sucursal: 3, disponible: 0 },
      { id_vehiculo: 6, marca: "Kia", modelo: "Rio", anio: 2020, precio: 98000, id_sucursal: 3, disponible: 1 },
      { id_vehiculo: 7, marca: "Nissan", modelo: "Sentra", anio: 2022, precio: 135000, id_sucursal: 1, disponible: 0 },
      { id_vehiculo: 8, marca: "Mazda", modelo: "CX-5", anio: 2023, precio: 260000, id_sucursal: 2, disponible: 1 },
    ],
    ventas: [
      { id_venta: 1, id_vehiculo: 1, id_cliente: 1, id_empleado: 1, fecha: "2025-01-15", precio_venta: 142000 },
      { id_venta: 2, id_vehiculo: 3, id_cliente: 3, id_empleado: 3, fecha: "2025-02-03", precio_venta: 148000 },
      { id_venta: 3, id_vehiculo: 5, id_cliente: 4, id_empleado: 5, fecha: "2025-02-20", precio_venta: 205000 },
      { id_venta: 4, id_vehiculo: 7, id_cliente: 2, id_empleado: 1, fecha: "2025-03-11", precio_venta: 133000 },
      { id_venta: 5, id_vehiculo: 1, id_cliente: 5, id_empleado: 2, fecha: "2025-03-18", precio_venta: 141000 },
    ],
  };
  /* db.meta: restricciones reales del escenario (PK/NOT NULL/FK), usadas por
     INSERT (Lección 4.1.3) para validar filas nuevas contra los datos base. */
  const meta = {
    sucursales: {
      types: { id_sucursal: "INT", nombre: "VARCHAR", ciudad: "VARCHAR" },
      notNull: ["nombre", "ciudad"],
      pk: ["id_sucursal"],
      unique: [],
      fks: [],
    },
    empleados: {
      types: { id_empleado: "INT", nombre: "VARCHAR", puesto: "VARCHAR", id_sucursal: "INT", comision_pct: "DECIMAL" },
      notNull: ["nombre", "puesto", "id_sucursal"],
      pk: ["id_empleado"],
      unique: [],
      fks: [{ cols: ["id_sucursal"], refTable: "sucursales", refCols: ["id_sucursal"] }],
    },
    clientes: {
      types: { id_cliente: "INT", nombre: "VARCHAR", ciudad: "VARCHAR", email: "VARCHAR" },
      notNull: ["nombre", "ciudad"],
      pk: ["id_cliente"],
      unique: [],
      fks: [],
    },
    vehiculos: {
      types: { id_vehiculo: "INT", marca: "VARCHAR", modelo: "VARCHAR", anio: "INT", precio: "DECIMAL", id_sucursal: "INT", disponible: "BIT" },
      notNull: ["marca", "modelo", "anio", "precio", "id_sucursal", "disponible"],
      pk: ["id_vehiculo"],
      unique: [],
      fks: [{ cols: ["id_sucursal"], refTable: "sucursales", refCols: ["id_sucursal"] }],
    },
    ventas: {
      types: { id_venta: "INT", id_vehiculo: "INT", id_cliente: "INT", id_empleado: "INT", fecha: "DATE", precio_venta: "DECIMAL" },
      notNull: ["id_vehiculo", "id_cliente", "id_empleado", "fecha", "precio_venta"],
      pk: ["id_venta"],
      unique: [],
      fks: [
        { cols: ["id_vehiculo"], refTable: "vehiculos", refCols: ["id_vehiculo"] },
        { cols: ["id_cliente"], refTable: "clientes", refCols: ["id_cliente"] },
        { cols: ["id_empleado"], refTable: "empleados", refCols: ["id_empleado"] },
      ],
    },
  };
  const db = { schema, data, meta };
  if (typeof module !== "undefined" && module.exports) module.exports = db;
  global.AUTOPRISMA = db;
})(typeof window !== "undefined" ? window : globalThis);
