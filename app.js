(() => {
  "use strict";

  const KEYS = {
    profile: "ruta40_profile",
    lessons: "ruta40_lessons",
    challenge: "ruta40_challenge",
    docs: "ruta40_docs",
    easy: "ruta40_easy"
  };

  const profileNames = {
    callcenter: "Call center y servicio al cliente",
    ventas: "Ventas y comercio",
    administrativo: "Auxiliar administrativo",
    construccion: "Construcción y obra",
    otro: "Otra experiencia"
  };

  const examples = {
    callcenter: {
      digitalizacion: "Ejemplo: registrar cada conversación en un sistema CRM.",
      conectividad: "Ejemplo: atender por llamada, chat y correo desde una misma plataforma.",
      automatizacion: "Ejemplo: enviar automáticamente una encuesta al terminar la atención.",
      ia: "Ejemplo: una IA sugiere respuestas para preguntas frecuentes.",
      datos: "Ejemplo: revisar el tiempo promedio de atención y la satisfacción.",
      iot: "Ejemplo: los equipos de telefonía informan fallas automáticamente.",
      nube: "Ejemplo: ingresar al sistema de atención desde diferentes lugares.",
      seguridad: "Ejemplo: verificar la identidad sin compartir datos sensibles.",
      robotica: "Ejemplo: utilizar sistemas inteligentes de distribución de llamadas.",
      procesos: "Ejemplo: reducir los pasos para resolver una solicitud.",
      indicadores: "Ejemplo: medir tiempo de respuesta, solución y satisfacción.",
      colaboracion: "Ejemplo: revisar una respuesta creada por una IA antes de enviarla."
    },
    ventas: {
      digitalizacion: "Ejemplo: registrar clientes, pedidos y productos en una aplicación.",
      conectividad: "Ejemplo: vender por WhatsApp, redes sociales y una tienda virtual.",
      automatizacion: "Ejemplo: enviar recordatorios automáticos a clientes interesados.",
      ia: "Ejemplo: recomendar productos según lo que busca el cliente.",
      datos: "Ejemplo: identificar los productos más vendidos.",
      iot: "Ejemplo: sensores que actualizan el inventario.",
      nube: "Ejemplo: consultar ventas e inventario desde cualquier dispositivo.",
      seguridad: "Ejemplo: reconocer mensajes de fraude y proteger pagos.",
      robotica: "Ejemplo: usar lectores de códigos o sistemas de autopago.",
      procesos: "Ejemplo: reducir el tiempo entre el pedido y la entrega.",
      indicadores: "Ejemplo: medir ventas, conversión y clientes recurrentes.",
      colaboracion: "Ejemplo: adaptar una recomendación automática al cliente."
    },
    administrativo: {
      digitalizacion: "Ejemplo: convertir formatos en papel en formularios digitales.",
      conectividad: "Ejemplo: compartir documentos y calendarios con el equipo.",
      automatizacion: "Ejemplo: organizar archivos o enviar recordatorios automáticamente.",
      ia: "Ejemplo: resumir documentos y clasificar solicitudes.",
      datos: "Ejemplo: crear tablas y reportes para apoyar decisiones.",
      iot: "Ejemplo: controlar ingreso o consumo mediante sensores.",
      nube: "Ejemplo: trabajar en documentos compartidos y respaldados.",
      seguridad: "Ejemplo: controlar permisos para acceder a documentos.",
      robotica: "Ejemplo: digitalizar documentos con escáneres inteligentes.",
      procesos: "Ejemplo: evitar escribir los mismos datos en varios sistemas.",
      indicadores: "Ejemplo: medir solicitudes pendientes y tiempos de respuesta.",
      colaboracion: "Ejemplo: validar la información generada automáticamente."
    },
    construccion: {
      digitalizacion: "Ejemplo: registrar materiales, avances y novedades con fotos desde el celular.",
      conectividad: "Ejemplo: compartir planos y cambios con el equipo de obra.",
      automatizacion: "Ejemplo: recibir una alerta cuando faltan materiales.",
      ia: "Ejemplo: analizar imágenes para identificar riesgos o avances.",
      datos: "Ejemplo: comparar material planeado, utilizado y disponible.",
      iot: "Ejemplo: sensores que miden temperatura, movimiento o estado de equipos.",
      nube: "Ejemplo: consultar planos y reportes sin cargar carpetas de papel.",
      seguridad: "Ejemplo: reportar incidentes y proteger el acceso a equipos.",
      robotica: "Ejemplo: utilizar drones para observar zonas altas.",
      procesos: "Ejemplo: registrar una novedad una sola vez y avisar a los responsables.",
      indicadores: "Ejemplo: medir avance de obra, desperdicio y accidentes.",
      colaboracion: "Ejemplo: combinar la experiencia del trabajador con mediciones digitales."
    }
  };

  const careers = {
    callcenter: [
      { title: "Agente de servicio digital", icon: "💬", keywords: ["servicio", "cliente", "llamada", "chat", "correo", "pqrs", "crm"], why: "Aprovecha la experiencia atendiendo personas y resolviendo solicitudes.", learn: "CRM, escritura para chat, manejo de datos y canales digitales." },
      { title: "Monitor de chatbot o asistente de IA", icon: "🤖", keywords: ["chat", "servicio", "calidad", "respuesta", "protocolo", "ia"], why: "Requiere revisar respuestas automáticas y detectar cuándo debe intervenir una persona.", learn: "Fundamentos de IA, redacción clara y control de calidad." },
      { title: "Analista junior de calidad de atención", icon: "🎯", keywords: ["calidad", "indicador", "excel", "llamada", "auditoria", "servicio"], why: "Utiliza la escucha, los protocolos y la evaluación del servicio.", learn: "Excel, indicadores, auditoría de llamadas y retroalimentación." },
      { title: "Soporte remoto de primer nivel", icon: "🖥️", keywords: ["soporte", "cliente", "computador", "incidente", "solucion"], why: "Combina comunicación con solución guiada de problemas básicos.", learn: "Mesa de ayuda, tickets y fundamentos técnicos." }
    ],
    ventas: [
      { title: "Asesor de ventas digitales", icon: "📲", keywords: ["ventas", "cliente", "whatsapp", "producto", "meta", "negociacion"], why: "Traslada la experiencia comercial a canales digitales.", learn: "CRM, comercio electrónico, WhatsApp Business y seguimiento." },
      { title: "Operador de comercio electrónico", icon: "🛍️", keywords: ["producto", "inventario", "pedido", "venta", "tienda", "internet"], why: "Gestiona productos, pedidos, inventario y atención en tiendas virtuales.", learn: "Catálogos digitales, marketplaces, inventario y despacho." },
      { title: "Asistente CRM comercial", icon: "📋", keywords: ["crm", "excel", "cliente", "seguimiento", "base", "datos"], why: "Organiza prospectos y apoya el seguimiento de oportunidades.", learn: "CRM, calidad de datos, embudos de venta e informes." },
      { title: "Representante de desarrollo de ventas junior", icon: "📈", keywords: ["venta", "llamada", "prospeccion", "cliente", "meta"], why: "Aprovecha habilidades de contacto, persuasión y seguimiento.", learn: "Prospección digital, guiones, CRM y métricas comerciales." }
    ],
    administrativo: [
      { title: "Auxiliar administrativo digital", icon: "💻", keywords: ["archivo", "documento", "excel", "correo", "agenda", "administrativo"], why: "Moderniza tareas de oficina con herramientas colaborativas.", learn: "Ofimática en la nube, formularios, calendarios y seguridad." },
      { title: "Digitador o gestor de datos", icon: "⌨️", keywords: ["digitacion", "datos", "excel", "registro", "base", "informacion"], why: "Aprovecha precisión, orden y manejo de información.", learn: "Excel, validación de datos, bases de datos básicas y privacidad." },
      { title: "Asistente de automatización de procesos", icon: "⚙️", keywords: ["proceso", "formulario", "reporte", "automatizacion", "documento"], why: "Identifica tareas repetitivas y ayuda a convertirlas en flujos digitales.", learn: "Mapeo de procesos, herramientas no-code y automatización." },
      { title: "Analista operativo junior", icon: "📊", keywords: ["reporte", "indicador", "excel", "operacion", "control", "seguimiento"], why: "Utiliza reportes e indicadores para hacer seguimiento a la operación.", learn: "Excel intermedio, tableros e indicadores." }
    ],
    construccion: [
      { title: "Auxiliar de control digital de obra", icon: "📱", keywords: ["obra", "material", "avance", "registro", "seguridad", "herramienta"], why: "Combina conocimiento de obra con registros, fotografías y reportes digitales.", learn: "Aplicaciones móviles, hojas de cálculo y documentación de avances." },
      { title: "Auxiliar BIM", icon: "🏗️", keywords: ["plano", "medida", "obra", "construccion", "autocad", "bim"], why: "Apoya la lectura, actualización y organización de modelos y planos digitales.", learn: "Lectura de planos, modelado BIM básico y Revit." },
      { title: "Auxiliar de levantamiento con drones", icon: "🚁", keywords: ["altura", "medicion", "obra", "foto", "terreno", "seguridad"], why: "La experiencia en terreno ayuda a interpretar imágenes y necesidades de inspección.", learn: "Normas de drones, fotografía, cartografía y seguridad." },
      { title: "Monitor de seguridad y equipos conectados", icon: "🦺", keywords: ["seguridad", "riesgo", "equipo", "inspeccion", "mantenimiento"], why: "Aprovecha la experiencia identificando riesgos y condiciones de equipos.", learn: "Sensores, reportes digitales, SST y mantenimiento básico." },
      { title: "Auxiliar de inventario de materiales", icon: "📦", keywords: ["material", "inventario", "bodega", "entrada", "salida", "obra"], why: "Relaciona el conocimiento de materiales con sistemas de inventario.", learn: "Aplicaciones de inventario, Excel y trazabilidad." }
    ],
    otro: [
      { title: "Auxiliar digital multiservicio", icon: "🧩", keywords: ["cliente", "excel", "whatsapp", "datos", "organizacion"], why: "Permite comenzar con tareas digitales de apoyo en diferentes sectores.", learn: "Ofimática, atención digital, seguridad y manejo de información." },
      { title: "Operador de datos junior", icon: "📊", keywords: ["datos", "registro", "informacion", "excel"], why: "Es una puerta de entrada para personas organizadas y cuidadosas.", learn: "Digitación, Excel, validación y privacidad." }
    ]
  };

  const quiz = [
    { q: "¿Qué significa digitalizar una tarea?", options: ["Pasarla del papel o la memoria a una herramienta digital", "Comprar una máquina costosa", "Eliminar todos los trabajadores"], answer: 0 },
    { q: "¿Para qué sirven los datos?", options: ["Solo para llenar formularios", "Para entender resultados y tomar decisiones", "Para publicar contraseñas"], answer: 1 },
    { q: "¿Cuál es un ejemplo de Internet de las Cosas?", options: ["Un sensor que informa el estado de una máquina", "Una carpeta de papel", "Una llamada sin registro"], answer: 0 },
    { q: "¿Qué debe hacer una persona con una respuesta creada por IA?", options: ["Enviarla sin leer", "Revisarla y adaptarla", "Compartir datos privados"], answer: 1 },
    { q: "¿Qué práctica mejora la seguridad digital?", options: ["Usar la misma clave", "Abrir cualquier enlace", "Usar claves seguras y verificar mensajes"], answer: 2 }
  ];

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

  function normalize(text = "") {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/g, " ");
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function toast(message) {
    $("#toastBody").textContent = message;
    bootstrap.Toast.getOrCreateInstance($("#appToast")).show();
  }

  function readableText(element) {
    if (!element) return "";
    const clone = element.cloneNode(true);
    clone.querySelectorAll("script, style, button, input, select, textarea").forEach(item => item.remove());
    return clone.innerText.replace(/\s+/g, " ").trim();
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      toast("Este navegador no permite lectura en voz alta.");
      return;
    }
    window.speechSynthesis.cancel();
    const voice = new SpeechSynthesisUtterance(text);
    voice.lang = "es-CO";
    voice.rate = document.body.classList.contains("easy-mode") ? 0.82 : 0.95;
    window.speechSynthesis.speak(voice);
  }

  function initAudio() {
    $$(".btn-leer").forEach(button => {
      button.addEventListener("click", () => {
        const value = button.dataset.readTarget;
        const target = value === "parent" ? button.parentElement : document.querySelector(value);
        const text = readableText(target);
        if (text) speak(text);
      });
    });

    $("#btnDetenerVoz").addEventListener("click", () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    });
  }

  function selectProfile(profile) {
    if (!profileNames[profile]) return;

    localStorage.setItem(KEYS.profile, profile);
    $$(".profile-card").forEach(card => {
      const active = card.dataset.profile === profile;
      card.classList.toggle("active", active);
      card.setAttribute("aria-pressed", String(active));
    });

    const alert = $("#perfilSeleccionado");
    alert.classList.remove("d-none");
    alert.innerHTML = `<strong>Ruta seleccionada:</strong> ${profileNames[profile]}. Los ejemplos y recomendaciones se adaptaron a tu experiencia.`;
    $("#perfilActual").value = profile;

    $$('[data-example]').forEach(element => {
      const key = element.dataset.example;
      if (examples[profile]?.[key]) element.textContent = examples[profile][key];
    });

    const jobs = (careers[profile] || []).slice(0, 3).map(item => item.title);
    if (jobs.length) {
      $("#cargoBuscar").value = jobs[0];
      renderSuggestions(jobs);
    }
  }

  function initProfiles() {
    $$(".profile-card").forEach(card => {
      card.addEventListener("click", () => {
        selectProfile(card.dataset.profile);
        $("#aprender").scrollIntoView({ behavior: "smooth" });
      });
    });

    const saved = localStorage.getItem(KEYS.profile);
    if (saved) selectProfile(saved);
  }

  function savedLessons() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.lessons)) || [];
    } catch {
      return [];
    }
  }

  function updateProgress() {
    const all = $$(".lesson-complete");
    const completed = all.filter(item => item.checked).length;
    const percent = Math.round((completed / all.length) * 100);
    const bar = $("#barraProgreso");
    bar.style.width = `${percent}%`;
    bar.textContent = `${percent}%`;
    bar.parentElement.setAttribute("aria-valuenow", String(percent));
  }

  function initLearning() {
    const saved = savedLessons();

    $$(".lesson-complete").forEach(check => {
      check.checked = saved.includes(check.value);
      check.addEventListener("change", () => {
        const selected = $$(".lesson-complete:checked").map(item => item.value);
        localStorage.setItem(KEYS.lessons, JSON.stringify(selected));
        updateProgress();
        if (selected.length === $$(".lesson-complete").length) toast("¡Felicitaciones! Completaste todas las lecciones.");
      });
    });

    updateProgress();
    $("#retoRespuesta").value = localStorage.getItem(KEYS.challenge) || "";
    $("#guardarReto").addEventListener("click", () => {
      const value = $("#retoRespuesta").value.trim();
      if (!value) return toast("Escribe primero una idea.");
      localStorage.setItem(KEYS.challenge, value);
      toast("Tu idea quedó guardada en este navegador.");
    });
  }

  function renderQuiz() {
    $("#quizContainer").innerHTML = quiz.map((item, index) => `
      <fieldset class="quiz-question">
        <legend class="h6 fw-bold">${index + 1}. ${item.q}</legend>
        ${item.options.map((option, optionIndex) => `
          <div class="form-check mt-2">
            <input class="form-check-input" type="radio" name="quiz-${index}" id="quiz-${index}-${optionIndex}" value="${optionIndex}">
            <label class="form-check-label" for="quiz-${index}-${optionIndex}">${option}</label>
          </div>
        `).join("")}
      </fieldset>
    `).join("");

    $("#quizForm").addEventListener("submit", event => {
      event.preventDefault();
      let score = 0;
      let answered = 0;

      quiz.forEach((item, index) => {
        const selected = $(`input[name="quiz-${index}"]:checked`);
        if (selected) {
          answered += 1;
          if (Number(selected.value) === item.answer) score += 1;
        }
      });

      const output = $("#quizResultado");
      if (answered < quiz.length) {
        output.innerHTML = `<div class="alert alert-warning">Responde las ${quiz.length} preguntas.</div>`;
        return;
      }

      const percent = Math.round((score / quiz.length) * 100);
      const good = percent >= 80;
      const middle = percent >= 60 && percent < 80;
      output.innerHTML = `<div class="alert ${good ? "alert-success" : middle ? "alert-info" : "alert-warning"}">
        <strong>Resultado: ${score} de ${quiz.length} (${percent}%).</strong><br>
        ${good ? "¡Muy bien! Reconoces los conceptos principales." : middle ? "Vas por buen camino. Repasa las dudas." : "Repasa las lecciones y vuelve a intentarlo."}
      </div>`;
    });
  }

  function analyzeCv() {
    const profile = $("#perfilActual").value || localStorage.getItem(KEYS.profile) || "otro";
    const years = Math.max(0, Number($("#experienciaAnios").value) || 0);
    const tools = $("#herramientas").value.trim();
    const cv = $("#cvTexto").value.trim();

    if (!tools && !cv) {
      $("#resultadoOrientacion").innerHTML = `<div class="alert alert-warning">Escribe funciones, conocimientos o herramientas para realizar el análisis.</div>`;
      return;
    }

    const corpus = normalize(`${profileNames[profile] || ""} ${tools} ${cv}`);
    const options = careers[profile] || careers.otro;
    const ranked = options.map(job => {
      const matches = job.keywords.filter(keyword => corpus.includes(normalize(keyword)));
      return { ...job, matches, score: 30 + matches.length * 12 + Math.min(years, 5) * 3 };
    }).sort((a, b) => b.score - a.score).slice(0, 4);

    const allKeywords = [...new Set(options.flatMap(job => job.keywords))];
    const strengths = allKeywords.filter(keyword => corpus.includes(normalize(keyword))).slice(0, 6);
    const digitalWords = ["excel", "crm", "datos", "digital", "computador", "whatsapp", "correo", "internet", "bim", "autocad", "ia"];
    const digitalCount = digitalWords.filter(word => corpus.includes(word)).length;

    let level = "Inicial";
    let explanation = "Puedes comenzar con formación digital básica y práctica acompañada.";
    if (digitalCount >= 2 || years >= 3) {
      level = "En desarrollo";
      explanation = "Ya tienes habilidades transferibles. Conviene fortalecer una herramienta específica.";
    }
    if (digitalCount >= 5) {
      level = "Preparado para una transición";
      explanation = "Tu perfil muestra varias competencias útiles para cargos digitales de entrada.";
    }

    const score = Math.min(95, 45 + strengths.length * 6 + Math.min(years, 5) * 3);

    $("#resultadoOrientacion").innerHTML = `
      <div class="d-flex flex-column flex-sm-row align-items-sm-center gap-3 mb-4">
        <div class="score-circle">${score}%</div>
        <div>
          <span class="badge text-bg-primary mb-2">${level}</span>
          <h3 class="h4 mb-1">Potencial de transición laboral</h3>
          <p class="mb-0">${explanation}</p>
        </div>
      </div>

      <h4 class="h5">Habilidades reconocidas</h4>
      <div class="mb-4">
        ${strengths.length ? strengths.map(item => `<span class="badge rounded-pill text-bg-light border me-1 mb-1">${escapeHtml(item)}</span>`).join("") : `<span class="text-secondary">Agrega más detalles para identificar habilidades.</span>`}
      </div>

      <h4 class="h5">Cargos que podrías explorar</h4>
      <div class="recommendation-list">
        ${ranked.map(job => `
          <article class="recommendation-item">
            <div class="d-flex gap-3">
              <span class="fs-2" aria-hidden="true">${job.icon}</span>
              <div>
                <h5 class="mb-1">${job.title}</h5>
                <p class="mb-1"><strong>Por qué:</strong> ${job.why}</p>
                <p class="mb-0"><strong>Qué aprender:</strong> ${job.learn}</p>
              </div>
            </div>
          </article>
        `).join("")}
      </div>

      <div class="alert alert-info mt-4"><strong>Siguiente paso:</strong> busca diez vacantes del cargo elegido y anota las habilidades que más se repiten.</div>
      <div class="d-flex flex-wrap gap-2">
        <button id="usarCargo" class="btn btn-primary" type="button">Buscar el primer cargo</button>
        <button id="leerResultado" class="btn btn-outline-primary" type="button">🔊 Escuchar orientación</button>
      </div>`;

    $("#usarCargo").addEventListener("click", () => {
      $("#cargoBuscar").value = ranked[0].title;
      renderSuggestions(ranked.slice(0, 3).map(job => job.title));
      $("#vacantes").scrollIntoView({ behavior: "smooth" });
    });

    $("#leerResultado").addEventListener("click", () => speak(readableText($("#resultadoOrientacion"))));
  }

  function initCv() {
    $("#cvArchivo").addEventListener("change", event => {
      const file = event.target.files[0];
      if (!file) return;
      if (file.type !== "text/plain" && !file.name.toLowerCase().endsWith(".txt")) {
        toast("Solo se puede leer directamente un archivo .txt.");
        event.target.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        $("#cvTexto").value = String(reader.result || "");
        toast("El archivo fue cargado.");
      };
      reader.onerror = () => toast("No fue posible leer el archivo.");
      reader.readAsText(file, "UTF-8");
    });

    $("#analizarCv").addEventListener("click", analyzeCv);
  }

  function renderSuggestions(items) {
    const container = $("#jobSuggestions");
    if (!items.length) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = `<p class="fw-bold mb-2">Búsquedas sugeridas:</p>
      <div>${items.map(item => `<button class="suggestion-chip" type="button" data-job="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join("")}</div>`;

    $$(".suggestion-chip", container).forEach(button => {
      button.addEventListener("click", () => {
        $("#cargoBuscar").value = button.dataset.job;
        toast(`Búsqueda seleccionada: ${button.dataset.job}`);
      });
    });
  }

  function openPortal(portal) {
    const job = $("#cargoBuscar").value.trim() || "empleo industria 4.0";
    const city = $("#ciudadBuscar").value.trim() || "Colombia";
    let url = "";

    if (portal === "sena") url = "https://ape.sena.edu.co/spe-web/spe/cartelera";
    if (portal === "linkedin") url = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(job)}&location=${encodeURIComponent(city)}`;
    if (portal === "google") url = `https://www.google.com/search?q=${encodeURIComponent(`${job} vacantes ${city}`)}`;
    if (portal === "formacion") url = `https://betowa.sena.edu.co/oferta?search=${encodeURIComponent(job)}`;

    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }

  function initJobs() {
    $("#prepararBusqueda").addEventListener("click", () => {
      const job = $("#cargoBuscar").value.trim();
      if (!job) {
        toast("Escribe un cargo o selecciona una sugerencia.");
        $("#cargoBuscar").focus();
        return;
      }
      renderSuggestions([job, `${job} junior`, `${job} sin experiencia`]);
      toast("La búsqueda está lista. Selecciona un portal.");
    });

    $$(".portal-card").forEach(button => button.addEventListener("click", () => openPortal(button.dataset.portal)));
  }

  function collectDocs() {
    return {
      exportedAt: new Date().toLocaleString("es-CO"),
      integrantes: $("#docIntegrantes").innerText.trim(),
      herramientas: $("#docHerramientas").innerText.trim(),
      proceso: $("#docProceso").innerText.trim(),
      criterios: $("#docCriterios").innerText.trim(),
      pruebas: $("#docPruebas").innerText.trim(),
      prompts: $$("#tablaPrompts tr").map(row => {
        const cells = $$("td", row);
        return { etapa: cells[0]?.innerText.trim() || "", prompt: cells[1]?.innerText.trim() || "", resultado: cells[2]?.innerText.trim() || "" };
      })
    };
  }

  function saveDocs(showMessage = true) {
    localStorage.setItem(KEYS.docs, JSON.stringify(collectDocs()));
    if (showMessage) $("#estadoDocumentacion").innerHTML = `<div class="alert alert-success">La documentación quedó guardada en este navegador.</div>`;
  }

  function restoreDocs() {
    const raw = localStorage.getItem(KEYS.docs);
    if (!raw) return;

    try {
      const docs = JSON.parse(raw);
      $("#docIntegrantes").innerText = docs.integrantes || "";
      $("#docHerramientas").innerText = docs.herramientas || "";
      $("#docProceso").innerText = docs.proceso || "";
      $("#docCriterios").innerText = docs.criterios || "";
      $("#docPruebas").innerText = docs.pruebas || "";
      if (Array.isArray(docs.prompts) && docs.prompts.length) {
        $("#tablaPrompts").innerHTML = docs.prompts.map(item => `<tr>
          <td contenteditable="true">${escapeHtml(item.etapa)}</td>
          <td contenteditable="true">${escapeHtml(item.prompt)}</td>
          <td contenteditable="true">${escapeHtml(item.resultado)}</td>
        </tr>`).join("");
      }
    } catch {
      localStorage.removeItem(KEYS.docs);
    }
  }

  function exportDocs() {
    const docs = collectDocs();
    const prompts = docs.prompts.map((item, index) => `PROMPT ${index + 1}\nEtapa: ${item.etapa}\nPrompt: ${item.prompt}\nResultado: ${item.resultado}`).join("\n\n");
    const content = `RUTA 4.0 — DOCUMENTACIÓN DEL PROYECTO\nFecha: ${docs.exportedAt}\n\n1. INTEGRANTES\n${docs.integrantes}\n\n2. HERRAMIENTAS\n${docs.herramientas}\n\n3. PROCESO\n${docs.proceso}\n\n4. PROMPTS\n${prompts}\n\n5. CRITERIOS DE ORIENTACIÓN\n${docs.criterios}\n\n6. PRUEBAS\n${docs.pruebas}`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "documentacion-ruta-4-0.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    saveDocs(false);
    $("#estadoDocumentacion").innerHTML = `<div class="alert alert-success">La documentación fue exportada.</div>`;
  }

  function initDocs() {
    restoreDocs();
    $("#guardarDocumentacion").addEventListener("click", () => saveDocs(true));
    $("#exportarDocumentacion").addEventListener("click", exportDocs);
    $("#agregarPrompt").addEventListener("click", () => {
      const row = document.createElement("tr");
      row.innerHTML = `<td contenteditable="true">Nueva etapa</td><td contenteditable="true">Escriba el prompt.</td><td contenteditable="true">Describa el resultado.</td>`;
      $("#tablaPrompts").appendChild(row);
      row.querySelector("td").focus();
    });
    $("#limpiarDocumentacion").addEventListener("click", () => {
      if (!window.confirm("¿Deseas borrar la copia guardada?")) return;
      localStorage.removeItem(KEYS.docs);
      $("#estadoDocumentacion").innerHTML = `<div class="alert alert-warning">La copia guardada fue eliminada. El contenido visible no se borró.</div>`;
    });
  }

  function initEasyMode() {
    const active = localStorage.getItem(KEYS.easy) === "true";
    document.body.classList.toggle("easy-mode", active);
    $("#btnModoFacil").setAttribute("aria-pressed", String(active));

    $("#btnModoFacil").addEventListener("click", event => {
      const enabled = document.body.classList.toggle("easy-mode");
      event.currentTarget.setAttribute("aria-pressed", String(enabled));
      localStorage.setItem(KEYS.easy, String(enabled));
      toast(enabled ? "Modo fácil activado." : "Modo fácil desactivado.");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEasyMode();
    initAudio();
    initProfiles();
    initLearning();
    renderQuiz();
    initCv();
    initJobs();
    initDocs();
  });
})();
