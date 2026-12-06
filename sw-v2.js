<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registro de Proveedores</title>
  <meta name="theme-color" content="#1e3c72">
  <link rel="manifest" href="manifest.json">
  <link rel="apple-touch-icon" href="icon-192.png">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, sans-serif; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #1e3c72, #2a5298);
      padding: 20px;
    }
    .contenedor {
      background: #fff;
      padding: 30px 24px;
      border-radius: 16px;
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
      width: 100%;
      max-width: 480px;
      margin-top: 20px;
      position: relative;
    }
    h1 { text-align: center; color: #1e3c72; font-size: 24px; margin-bottom: 8px; }
    .subtitulo { text-align: center; color: #777; font-size: 13px; margin-bottom: 25px; }
    
    .seccion { display: none; }
    .seccion.activa { display: block; }

    .campo { margin-bottom: 18px; position: relative; }
    label { display: block; font-size: 14px; font-weight: 600; color: #333; margin-bottom: 6px; }
    
    input, select {
      width: 100%;
      padding: 12px 14px;
      border: 2px solid #ddd;
      border-radius: 10px;
      font-size: 15px;
      outline: none;
      transition: border-color 0.3s, box-shadow 0.3s;
      background: #fff;
    }
    input:focus, select:focus { border-color: #2a5298; box-shadow: 0 0 0 3px rgba(42, 82, 152, 0.15); }
    
    /* Autocompletado */
    .sugerencias {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: #fff;
      border: 1px solid #ddd;
      border-top: none;
      border-radius: 0 0 10px 10px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      z-index: 100;
      max-height: 150px;
      overflow-y: auto;
      display: none;
    }
    .sugerencias.activo { display: block; }
    .sugerencia-item {
      padding: 10px 14px;
      cursor: pointer;
      font-size: 14px;
      border-bottom: 1px solid #eee;
    }
    .sugerencia-item:hover { background: #f0f4f8; }
    .sugerencia-item:last-child { border-bottom: none; }

    button {
      width: 100%;
      padding: 14px;
      margin-top: 10px;
      background: #25d366;
      color: #fff;
      border: none;
      border-radius: 10px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: background 0.3s, transform 0.15s;
    }
    button:hover { background: #1ebe5b; }
    button:active { transform: scale(0.98); }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
    button svg { width: 22px; height: 22px; }
    
    .btn-primario { background: #1e3c72; }
    .btn-primario:hover { background: #2a5298; }
    
    /* Botón para abrir lista */
    .btn-lista {
      background: #fff;
      color: #1e3c72;
      border: 2px solid #1e3c72;
      margin-bottom: 15px;
    }
    .btn-lista:hover { background: #f0f4f8; }

    .nota { margin-top: 18px; font-size: 12px; color: #999; text-align: center; line-height: 1.5; }
    
    #btnInstalar {
      background: #1e3c72;
      margin-top: 14px;
      display: none;
    }
    #btnInstalar:hover { background: #2a5298; }

    .alerta {
      background: #ffe8e8;
      color: #c0392b;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      margin-bottom: 15px;
      display: none;
    }
    .alerta.ok { background: #e8f8ec; color: #1e7e34; display: block; }
    .alerta.error { display: block; }

    /* MODAL DE LISTA */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      z-index: 999;
    }
    .modal-overlay.activo { display: flex; }
    .modal-contenido {
      background: #fff;
      border-radius: 16px;
      padding: 20px;
      max-width: 400px;
      width: 100%;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
    }
    .modal-contenido h2 { color: #1e3c72; font-size: 18px; margin-bottom: 10px; text-align: center; }
    .modal-lista {
      overflow-y: auto;
      flex-grow: 1;
      margin-bottom: 10px;
    }
    .tarjeta-proveedor {
      background: #f7f9fc;
      border-left: 5px solid #1e3c72;
      border-radius: 10px;
      padding: 14px 16px;
      margin-bottom: 10px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .tarjeta-proveedor:hover { background: #e8eef5; }
    .tarjeta-proveedor h3 { color: #1e3c72; font-size: 16px; margin-bottom: 4px; }
    .tarjeta-proveedor p { font-size: 14px; color: #555; }
    
    .btn-cerrar {
      background: #95a5a6;
      margin-top: 10px;
    }
    .btn-cerrar:hover { background: #7f8c8d; }

    .vacio { text-align: center; color: #999; padding: 20px; font-size: 14px; }

    /* SECCIÓN DE PRODUCTOS (DEVOLUCIONES) */
    #seccionProductos {
      display: none; /* Oculto por defecto */
      background: #f9fbfd;
      border: 1px solid #dce4ec;
      border-radius: 10px;
      padding: 15px;
      margin-bottom: 18px;
    }
    #seccionProductos h3 { color: #1e3c72; font-size: 16px; margin-bottom: 10px; text-align: center; }
    .producto-item {
      background: #fff;
      border: 1px solid #eee;
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 10px;
      position: relative;
    }
    .producto-item .campo { margin-bottom: 10px; }
    .producto-item .campo:last-child { margin-bottom: 0; }
    .btn-eliminar-prod {
      background: #e74c3c;
      color: white;
      border: none;
      border-radius: 5px;
      padding: 5px 10px;
      font-size: 12px;
      cursor: pointer;
      position: absolute;
      top: 10px;
      right: 10px;
    }
    .btn-agregar-prod {
      background: #3498db;
      margin-top: 10px;
    }
    .btn-agregar-prod:hover { background: #2980b9; }
  </style>
</head>
<body>

  <div class="contenedor">
    
    <!-- MENÚ PRINCIPAL -->
    <div id="menuPrincipal" class="seccion activa">
      <h1>📦 Proveedores</h1>
      <p class="subtitulo">Registra o busca un proveedor</p>

      <button class="btn-primario" onclick="irA('registro')">
        ➕ Registrar / Enviar Proveedor
      </button>
      <button type="button" id="btnInstalar">
        ⬇️ Instalar en el teléfono
      </button>
    </div>

    <!-- REGISTRO -->
    <div id="registro" class="seccion">
      <button class="back" onclick="irA('menuPrincipal')">← Volver al menú</button>
      <h1>📝 Registrar Proveedor</h1>
      
      <button type="button" class="btn-lista" onclick="abrirModalLista()">
        🔍 Ya te registraste antes? Busca tu proveedor aquí
      </button>

      <div id="alerta" class="alerta"></div>

      <form id="formProveedor">
        <div class="campo">
          <label for="numProveedor">Número de proveedor</label>
          <input type="text" id="numProveedor" placeholder="Ej: 12345" autocomplete="off" required>
          <div id="sugerenciasNum" class="sugerencias"></div>
        </div>

        <div class="campo">
          <label for="nombreProveedor">Nombre del proveedor</label>
          <input type="text" id="nombreProveedor" placeholder="Ej: Distribuidora ABC" autocomplete="off" required>
          <div id="sugerenciasNom" class="sugerencias"></div>
        </div>

        <div class="campo">
          <label for="tipoSolicitud">¿Qué necesitas?</label>
          <select id="tipoSolicitud" required onchange="toggleProductos()">
            <option value="CATÁLOGOS">📖 Sacar Catálogos</option>
            <option value="EXISTENCIAS">📦 Sacar Existencias</option>
            <option value="DEVOLUCIONES">🔄 Hacer Devoluciones</option>
          </select>
        </div>

        <!-- SECCIÓN DINÁMICA PARA DEVOLUCIONES -->
        <div id="seccionProductos">
          <h3>📋 Detalles de la Devolución</h3>
          <div id="listaProductos">
            <!-- Aquí se inyectan los productos -->
          </div>
          <button type="button" class="btn-agregar-prod" onclick="agregarProducto()">
            ➕ Agregar otro producto
          </button>
        </div>

        <button type="submit" id="btnEnviar">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Enviar por WhatsApp
        </button>
      </form>
      <p class="nota">Al enviar se abrirá WhatsApp con el mensaje listo para enviar.</p>
    </div>

  </div>

  <!-- MODAL FLOTANTE -->
  <div class="modal-overlay" id="modalLista">
    <div class="modal-contenido">
      <h2>📁 Proveedores Guardados</h2>
      <div class="campo" style="margin-bottom: 10px;">
        <input type="text" id="buscarProveedor" placeholder="🔍 Buscar..." oninput="renderListaProveedores()">
      </div>
      <div class="modal-lista" id="contenedorLista">
        <!-- Aquí se cargan -->
      </div>
      <button type="button" class="btn-cerrar" onclick="cerrarModalLista()">Cerrar</button>
    </div>
  </div>

  <script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
    import { getFirestore, collection, getDocs, addDoc, query, where, onSnapshot } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

    const firebaseConfig = {
      apiKey: "AIzaSyB1rq0wmhexQ3JHzfDGqt30C-kdhBG0uYA",
      authDomain: "proveedores-91703.firebaseapp.com",
      projectId: "proveedores-91703",
      storageBucket: "proveedores-91703.firebasestorage.app",
      messagingSenderId: "441667572905",
      appId: "1:441667572905:web:80d0b61710334a557285b8",
      measurementId: "G-BEEP0GKPV2"
    };

    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);

    window.firebaseDB = {
      db, collection, getDocs, addDoc, query, where, onSnapshot
    };
  </script>

  <script>
    const MI_WHATSAPP = "529987313575"; 
    let proveedores = []; 
    let contadorProductos = 0;

    const inputNum = document.getElementById("numProveedor");
    const inputNom = document.getElementById("nombreProveedor");
    const inputTipo = document.getElementById("tipoSolicitud");
    const sugNum = document.getElementById("sugerenciasNum");
    const sugNom = document.getElementById("sugerenciasNom");
    const alerta = document.getElementById("alerta");
    const seccionProductos = document.getElementById("seccionProductos");
    const listaProductos = document.getElementById("listaProductos");

    function irA(id) {
      document.querySelectorAll(".seccion").forEach(s => s.classList.remove("activa"));
      document.getElementById(id).classList.add("activa");
      window.scrollTo(0, 0);
    }

    // CONTROL DE PRODUCTOS (DEVOLUCIONES)
    function toggleProductos() {
      if (inputTipo.value === "DEVOLUCIONES") {
        seccionProductos.style.display = "block";
        if (listaProductos.children.length === 0) {
          agregarProducto(); // Agrega el primer campo automáticamente
        }
      } else {
        seccionProductos.style.display = "none";
      }
    }

    function agregarProducto() {
      contadorProductos++;
      const div = document.createElement("div");
      div.className = "producto-item";
      div.id = `producto-${contadorProductos}`;
      
      div.innerHTML = `
        <button type="button" class="btn-eliminar-prod" onclick="eliminarProducto(${contadorProductos})">X</button>
        <div class="campo">
          <label>Nombre del producto</label>
          <input type="text" class="prod-nombre" placeholder="Ej: Coca Cola 600ml" required>
        </div>
        <div class="campo">
          <label>Código SKU</label>
          <input type="text" class="prod-sku" placeholder="Ej: 123456" required>
        </div>
        <div class="campo">
          <label>Fecha de caducidad</label>
          <input type="date" class="prod-fecha" required>
        </div>
        <div class="campo">
          <label>Cantidad</label>
          <input type="number" class="prod-cantidad" placeholder="Ej: 10" min="1" required>
        </div>
      `;
      listaProductos.appendChild(div);
    }

    function eliminarProducto(id) {
      const div = document.getElementById(`producto-${id}`);
      if (div) {
        div.remove();
      }
      // Si ya no hay productos, ocultamos la sección o forzamos a agregar uno nuevo
      if (listaProductos.children.length === 0) {
        agregarProducto();
      }
    }

    // MODAL LISTA
    function abrirModalLista() {
      document.getElementById("modalLista").classList.add("activo");
      document.getElementById("buscarProveedor").value = "";
      renderListaProveedores();
    }

    function cerrarModalLista() {
      document.getElementById("modalLista").classList.remove("activo");
    }

    function suscribirDatos() {
      const { db, collection, onSnapshot } = window.firebaseDB;
      onSnapshot(collection(db, "proveedores"), (snapshot) => {
        proveedores = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        if (document.getElementById("modalLista").classList.contains("activo")) {
          renderListaProveedores();
        }
      });
    }

    function mostrarSugerencias(input, contenedor, campo) {
      const valor = input.value.toLowerCase().trim();
      if (valor.length < 1) {
        contenedor.classList.remove("activo");
        return;
      }
      const filtrados = proveedores.filter(p => 
        p[campo].toLowerCase().includes(valor)
      );
      if (filtrados.length === 0) {
        contenedor.classList.remove("activo");
        return;
      }
      contenedor.innerHTML = filtrados.map(p => `
        <div class="sugerencia-item" onclick="seleccionarProveedor('${p.id}')">
          <strong>${p.numero}</strong> - ${p.nombre}
        </div>
      `).join("");
      contenedor.classList.add("activo");
    }

    inputNum.addEventListener("input", () => mostrarSugerencias(inputNum, sugNum, "numero"));
    inputNom.addEventListener("input", () => mostrarSugerencias(inputNom, sugNom, "nombre"));

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".campo")) {
        sugNum.classList.remove("activo");
        sugNom.classList.remove("activo");
      }
    });

    function seleccionarProveedor(id) {
      const p = proveedores.find(x => x.id === id);
      if (!p) return;
      inputNum.value = p.numero;
      inputNom.value = p.nombre;
      sugNum.classList.remove("activo");
      sugNom.classList.remove("activo");
      cerrarModalLista();
      alerta.className = "alerta ok";
      alerta.textContent = "✅ Proveedor seleccionado. Elige qué necesitas y presiona Enviar.";
    }

    // ENVIAR FORMULARIO
    document.getElementById("formProveedor").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = document.getElementById("btnEnviar");
      const numero = inputNum.value.trim();
      const nombre = inputNom.value.trim();
      const tipo = inputTipo.value;

      if (!numero || !nombre) {
        alerta.className = "alerta error";
        alerta.textContent = "❌ Completa ambos campos.";
        return;
      }

      // VALIDACIÓN DE PRODUCTOS SI ES DEVOLUCIÓN
      let detallesProductos = [];
      if (tipo === "DEVOLUCIONES") {
        const items = document.querySelectorAll(".producto-item");
        if (items.length === 0) {
          alerta.className = "alerta error";
          alerta.textContent = "❌ Agrega al menos un producto para la devolución.";
          return;
        }
        
        let valid = true;
        items.forEach((item, index) => {
          const prodNombre = item.querySelector(".prod-nombre").value.trim();
          const prodSku = item.querySelector(".prod-sku").value.trim();
          const prodFecha = item.querySelector(".prod-fecha").value;
          const prodCant = item.querySelector(".prod-cantidad").value;

          if (!prodNombre || !prodSku || !prodFecha || !prodCant) {
            valid = false;
          }
          detallesProductos.push({
            nombre: prodNombre,
            sku: prodSku,
            fecha: prodFecha,
            cantidad: prodCant
          });
        });

        if (!valid) {
          alerta.className = "alerta error";
          alerta.textContent = "❌ Completa todos los datos de los productos.";
          return;
        }
      }

      btn.disabled = true;
      btn.textContent = "Procesando... ⏳";
      alerta.className = "alerta";

      try {
        const { db, collection, addDoc, query, where, getDocs } = window.firebaseDB;
        
        // Guardar proveedor
        const q = query(collection(db, "proveedores"), where("numero", "==", numero));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
          await addDoc(collection(db, "proveedores"), {
            numero: numero,
            nombre: nombre,
            creado: new Date().toISOString()
          });
        }

        // ARMAR MENSAJE DE WHATSAPP
        let emoji = "📖";
        if (tipo === "EXISTENCIAS") emoji = "📦";
        if (tipo === "DEVOLUCIONES") emoji = "🔄";

        let mensaje = 
          `*Solicitud de Proveedor*%0A%0A` +
          `📌 *Número de proveedor:* ${encodeURIComponent(numero)}%0A` +
          `🏢 *Nombre:* ${encodeURIComponent(nombre)}%0A%0A` +
          `${emoji} *SOLICITUD:* ${tipo}%0A%0A`;

        // Si es devolución, agregamos los productos al mensaje
        if (tipo === "DEVOLUCIONES") {
          mensaje += `*DETALLES DE LA DEVOLUCIÓN:*%0A`;
          detallesProductos.forEach((prod, i) => {
            mensaje += `-------------------%0A`;
            mensaje += `*Producto ${i+1}:* ${encodeURIComponent(prod.nombre)}%0A`;
            mensaje += `*SKU:* ${encodeURIComponent(prod.sku)}%0A`;
            mensaje += `*Caducidad:* ${encodeURIComponent(prod.fecha)}%0A`;
            mensaje += `*Cantidad:* ${encodeURIComponent(prod.cantidad)}%0A`;
          });
        }

        window.open(`https://wa.me/${MI_WHATSAPP}?text=${mensaje}`, "_blank");

        alerta.className = "alerta ok";
        alerta.textContent = `✅ Enviado a WhatsApp (${tipo}).`;
        
        // Limpiar formulario
        inputNum.value = "";
        inputNom.value = "";
        inputTipo.value = "CATÁLOGOS";
        seccionProductos.style.display = "none";
        listaProductos.innerHTML = "";
        contadorProductos = 0;

      } catch (error) {
        console.error(error);
        alerta.className = "alerta error";
        alerta.textContent = "❌ Error de conexión.";
      } finally {
        btn.disabled = false;
        btn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="currentColor" style="width:22px; height:22px;">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Enviar por WhatsApp
        `;
      }
    });

    function renderListaProveedores() {
      const contenedor = document.getElementById("contenedorLista");
      const busqueda = document.getElementById("buscarProveedor").value.toLowerCase().trim();

      let filtrados = proveedores;
      if (busqueda.length > 0) {
        filtrados = proveedores.filter(p => 
          p.numero.toLowerCase().includes(busqueda) || 
          p.nombre.toLowerCase().includes(busqueda)
        );
      }

      filtrados.sort((a, b) => a.nombre.localeCompare(b.nombre));

      if (filtrados.length === 0) {
        contenedor.innerHTML = '<div class="vacio">No se encontraron proveedores.</div>';
        return;
      }

      contenedor.innerHTML = filtrados.map(p => `
        <div class="tarjeta-proveedor" onclick="seleccionarProveedor('${p.id}')">
          <h3>${p.nombre}</h3>
          <p>📌 Número: <strong>${p.numero}</strong></p>
        </div>
      `).join("");
    }

    let deferredPrompt = null;
    const btnInstalar = document.getElementById("btnInstalar");

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      btnInstalar.style.display = "flex";
    });

    btnInstalar.addEventListener("click", async () => {
      if (!deferredPrompt) {
        alert("Instala manualmente desde el menú del navegador → 'Agregar a pantalla de inicio'.");
        return;
      }
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      btnInstalar.style.display = "none";
    });

    window.addEventListener("appinstalled", () => {
      btnInstalar.style.display = "none";
      deferredPrompt = null;
    });

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").then((reg) => {
          reg.onupdatefound = () => {
            const installingWorker = reg.installing;
            installingWorker.onstatechange = () => {
              if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
                window.location.reload(); 
              }
            };
          };
        }).catch((err) => console.log("❌ Error SW:", err));
      });
    }

    setTimeout(() => {
      suscribirDatos();
    }, 500);

  </script>
</body>
</html>
