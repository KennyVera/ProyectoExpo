<script lang="ts">
    import { perfilService } from '$lib/services/perfilService';
    import { onMount } from 'svelte';

    // --- INTERFACES (Para tipado fuerte y evitar errores de TS) ---
    interface Empresa { idEmpresa: number; nombreEmpresa: string; }
    interface Categoria { idCategoria: number; nombreCategoria: string; }
    interface Modalidad { idModalidad: number; nombreModalidad: string; }
    interface Jornada { idJornada: number; nombreJornada: string; }
    interface Ciudad { idCiudad: number; nombreCiudad: string; }

    interface Oferta {
        id_oferta?: number;
        titulo: string;
        descripcion: string;
        estado_oferta: string;
        nombre_empresa: string;
        fecha_inicio: string;
    }

    // --- ESTADO REACTIVO (Svelte 5 Runes) ---
    let ofertas = $state<Oferta[]>([]);
    let empresasDisponibles = $state<Empresa[]>([]);
    let modalidadesDisponibles = $state<Modalidad[]>([]);
    let categoriasDisponibles = $state<Categoria[]>([]);
    let jornadasDisponibles = $state<Jornada[]>([]);
    let ciudadesDisponibles = $state<Ciudad[]>([]);



    // Objeto para el formulario
    let nuevaOferta = $state({
        id_empresa: '',
        id_modalidad: '',
        id_categoria: '',
        id_jornada: '',
        titulo: '',
        descripcion: '',
        salario_promedio: null,
        fecha_inicio: '',
        fecha_cierre: '',
        estado_oferta: 'Activa',
        fecha_creacion: '',
        id_ciudad: ''
    });

    // --- CARGA DE DATOS (onMount) ---
    onMount(async () => {
        try {
            // Carga masiva conectada a tu AcademicController en Spring Boot
            const [ mod, cat, jor, ciu] = await Promise.all([
                perfilService.getModalidades(), // /api/academico/modalidades
                perfilService.getCategorias(),  // /api/academico/categorias
                perfilService.getJornadas(),
                perfilService.getCiudades()
            ]);

            modalidadesDisponibles = mod;
            categoriasDisponibles = cat;
            jornadasDisponibles = jor;
            ciudadesDisponibles= ciu;

            const idUsuario = localStorage.getItem('idUsuario');
            const rol = localStorage.getItem('rol');


        } catch (error: any) {
            console.error("Error al inicializar datos del backend:", error.message);
        }
    });



    function resetFormulario() {
        nuevaOferta = {
            id_empresa: '', id_modalidad: '', id_categoria: '', id_jornada: '',
            titulo: '', descripcion: '', salario_promedio: null,
            fecha_inicio: '', fecha_cierre: '', estado_oferta: 'Activa',
            fecha_creacion: '', id_ciudad: ''
        };
    }

    function getEstadoClass(estado: string) {
        const clases: Record<string, string> = {
            'Activa': 'badge-activa',
            'Pausada': 'badge-pausada',
            'Cerrada': 'badge-cerrada',
            'En Revisión': 'badge-revision'
        };
        return clases[estado] || '';
    }
</script>

<div class="section-card">
    <div class="section-header">
        <h3><span class="section-icon">💼</span> Gestión de Ofertas Laborales</h3>
    </div>

    <form class="form-section" >
        <h4 class="subsection-title">
            <span class="material-icons">add_circle</span>
            Crear Nueva Oferta
        </h4>

        <div class="form-grid">
            <div class="form-group full-width">
                <label for="titulo">Título de la Oferta *</label>
                <input
                        id="titulo"
                        type="text"
                        bind:value={nuevaOferta.titulo}
                        class="form-control"
                        placeholder="Ej: Desarrollador Java Senior"
                        required
                >
            </div>

            <div class="form-group">
                <label for="empresa">Empresa *</label>
                <select id="empresa" bind:value={nuevaOferta.id_empresa} class="form-control" required>
                    <option value="" disabled>Seleccionar empresa...</option>
                    {#each empresasDisponibles as emp}
                        <option value={emp.idEmpresa}>{emp.nombreEmpresa}</option>
                    {/each}
                </select>
            </div>

            <div class="form-group">
                <label for="cat">Categoría *</label>
                <select id="cat" bind:value={nuevaOferta.id_categoria} class="form-control" required>
                    <option value="" disabled>Seleccionar categoría...</option>
                    {#each categoriasDisponibles as cat}
                        <option value={cat.idCategoria}>{cat.nombreCategoria}</option>
                    {/each}
                </select>
            </div>

            <div class="form-group">
                <label for="mod">Modalidad *</label>
                <select id="mod" bind:value={nuevaOferta.id_modalidad} class="form-control" required>
                    <option value="" disabled>Seleccionar modalidad...</option>
                    {#each modalidadesDisponibles as mod}
                        <option value={mod.idModalidad}>{mod.nombreModalidad}</option>
                    {/each}
                </select>
            </div>

            <div class="form-group">
                <label for="jor">Jornada *</label>
                <select id="jor" bind:value={nuevaOferta.id_jornada} class="form-control" required>
                    <option value="" disabled>Seleccionar jornada...</option>
                    {#each jornadasDisponibles as jor}
                        <option value={jor.idJornada}>{jor.nombreJornada}</option>
                    {/each}
                </select>
            </div>

            <div class="form-group">
                <label for="ciudad">Ciudad</label>
                <select id="ciudad" bind:value={nuevaOferta.id_ciudad} class="form-control">
                    <option value="">Seleccionar ciudad...</option>
                    {#each ciudadesDisponibles as ciudad}
                        <option value={ciudad}>{ciudad}</option>
                    {/each}
                </select>
            </div>

            <div class="form-group">
                <label for="salario">Salario Promedio</label>
                <input
                        id="salario"
                        type="number"
                        bind:value={nuevaOferta.salario_promedio}
                        class="form-control"
                        placeholder="0.00"
                        step="0.01"
                >
            </div>

            <div class="form-group">
                <label for="f_inicio">Fecha Inicio *</label>
                <input id="f_inicio" type="date" bind:value={nuevaOferta.fecha_inicio} class="form-control" required>
            </div>

            <div class="form-group">
                <label for="f_cierre">Fecha Cierre *</label>
                <input id="f_cierre" type="date" bind:value={nuevaOferta.fecha_cierre} class="form-control" required>
            </div>

            <div class="form-group full-width">
                <label for="desc">Descripción de la Oferta *</label>
                <textarea
                        id="desc"
                        bind:value={nuevaOferta.descripcion}
                        class="form-control"
                        rows="4"
                        placeholder="Detalla los requisitos y beneficios..."
                        required
                ></textarea>
            </div>
        </div>

        <div class="actions-row">
            <button type="submit" class="btn-add-list">
                <span class="material-icons">publish</span>
                Publicar Oferta Laboral
            </button>
        </div>
    </form>

    <hr class="section-divider">

    <div class="docs-title">
        <span class="material-icons">work</span>
        Ofertas Publicadas
    </div>

    {#if ofertas.length === 0}
        <div class="empty-state">
            <span class="material-icons">work_off</span>
            <p>No hay ofertas publicadas aún en la base de datos.</p>
        </div>
    {:else}
        {#each ofertas as oferta, i}
            <div class="oferta-card">
                <div class="oferta-header">
                    <div class="oferta-titulo-section">
                        <h4 class="oferta-titulo">{oferta.titulo}</h4>
                        <span class="badge {getEstadoClass(oferta.estado_oferta)}">
                            {oferta.estado_oferta}
                        </span>
                    </div>
                    <p class="oferta-empresa">{oferta.nombre_empresa}</p>
                </div>

                <div class="oferta-body">
                    <p class="descripcion-corta">{oferta.descripcion}</p>
                    <div class="oferta-footer">
                        <span class="fecha">
                            <span class="material-icons" style="font-size: 14px;">event</span>
                            Inicio: {oferta.fecha_inicio}
                        </span>
                        <button
                                type="button"
                                class="btn-delete"

                        >
                            <span class="material-icons">delete</span>
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        {/each}
    {/if}
</div>

<style>
    /* ===== SECCIÓN OFERTAS LABORALES ===== */
    .section-card {
        background: white;
        border-radius: 20px;
        padding: 30px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
        margin-bottom: 25px;
    }

    .section-header {
        display: flex;
        align-items: center;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 2px solid #f0f0f0;
    }

    .section-header h3 {
        color: #1e293b;
        font-size: 22px;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 0;
    }

    .section-icon {
        width: 35px;
        height: 35px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 18px;
    }

    /* Subsección de Formulario */
    .form-section {
        background: #f8faff;
        border-radius: 15px;
        padding: 25px;
        margin-bottom: 30px;
    }

    .subsection-title {
        color: #1e293b;
        font-size: 18px;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 0 0 25px 0;
    }

    .subsection-title .material-icons {
        color: #667eea;
        font-size: 22px;
    }

    /* Grid de Formularios */
    .form-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
    }

    .form-group {
        display: flex;
        flex-direction: column;
    }

    .form-group.full-width {
        grid-column: 1 / -1;
    }

    .form-group label {
        color: #475569;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 8px;
    }

    .form-control {
        padding: 12px 16px;
        border: 2px solid #e2e8f0;
        border-radius: 10px;
        font-size: 14px;
        color: #334155;
        background: white;
        transition: all 0.3s ease;
        font-family: inherit;
    }

    .form-control:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    textarea.form-control {
        resize: vertical;
        min-height: 120px;
        line-height: 1.6;
    }

    /* Fila de Acciones */
    .actions-row {
        margin-top: 25px;
        display: flex;
        gap: 15px;
    }

    .btn-add-list {
        flex: 1;
        background: #4f46e5;
        color: white;
        border: none;
        padding: 14px 24px;
        border-radius: 10px;
        font-weight: 700;
        font-size: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .btn-add-list:hover {
        background: #4338ca;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
    }

    /* Divisor */
    .section-divider {
        border: 0;
        border-top: 2px solid #f1f5f9;
        margin: 30px 0;
    }

    /* Título de Ofertas */
    .docs-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 18px;
        font-weight: 700;
        color: #1e293b;
        margin-bottom: 25px;
    }

    .docs-title .material-icons {
        font-size: 22px;
        color: #667eea;
    }

    /* Estado Vacío */
    .empty-state {
        text-align: center;
        padding: 50px 20px;
        color: #94a3b8;
        background: #f8faff;
        border-radius: 12px;
    }

    .empty-state .material-icons {
        font-size: 64px;
        margin-bottom: 15px;
        opacity: 0.5;
    }

    .empty-state p {
        margin: 0;
        font-size: 16px;
        font-weight: 500;
    }

    /* ===== TARJETA DE OFERTA ===== */
    .oferta-card {
        background: white;
        border: 2px solid #e2e8f0;
        border-radius: 16px;
        margin-bottom: 20px;
        overflow: hidden;
        transition: all 0.3s ease;
    }

    .oferta-card:hover {
        border-color: #667eea;
        box-shadow: 0 8px 25px rgba(102, 126, 234, 0.15);
        transform: translateY(-2px);
    }

    /* Header de la Oferta */
    .oferta-header {
        background: linear-gradient(135deg, #667eea, #764ba2);
        padding: 20px 25px;
        color: white;
    }

    .oferta-titulo-section {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        margin-bottom: 8px;
        flex-wrap: wrap;
    }

    .oferta-titulo {
        color: white;
        font-size: 20px;
        font-weight: 800;
        margin: 0;
        flex: 1;
    }

    .oferta-empresa {
        font-size: 14px;
        opacity: 0.95;
        font-weight: 500;
    }

    /* Badges de Estado */
    .badge {
        display: inline-flex;
        align-items: center;
        padding: 6px 14px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .badge-activa {
        background: #22c55e;
        color: white;
    }

    .badge-pausada {
        background: #f59e0b;
        color: white;
    }

    .badge-cerrada {
        background: #ef4444;
        color: white;
    }

    .badge-revision {
        background: #3b82f6;
        color: white;
    }

    /* Body de la Oferta */
    .oferta-body {
        padding: 25px;
    }

    /* Grid de Información */
    .oferta-info-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-bottom: 25px;
    }

    .info-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: #f8faff;
        border-radius: 10px;
    }

    .info-icon {
        color: #667eea;
        font-size: 24px;
    }

    .info-content {
        display: flex;
        flex-direction: column;
    }

    .info-label {
        font-size: 11px;
        color: #64748b;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .info-value {
        font-size: 14px;
        color: #1e293b;
        font-weight: 700;
        margin-top: 2px;
    }

    /* Descripción */
    .oferta-descripcion {
        background: #f8faff;
        border-left: 4px solid #667eea;
        padding: 20px;
        border-radius: 10px;
        margin-bottom: 20px;
    }

    .oferta-descripcion strong {
        color: #475569;
        font-size: 14px;
        display: block;
        margin-bottom: 10px;
    }

    .oferta-descripcion p {
        color: #64748b;
        font-size: 14px;
        line-height: 1.8;
        margin: 0;
        white-space: pre-line;
    }

    /* Footer de la Oferta */
    .oferta-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 20px;
        border-top: 1px solid #e2e8f0;
    }

    .fecha-creacion {
        display: flex;
        align-items: center;
        gap: 6px;
        color: #64748b;
        font-size: 13px;
        font-weight: 500;
    }

    .fecha-creacion .material-icons {
        font-size: 18px;
    }

    /* Botón Eliminar */
    .btn-delete {
        padding: 10px 20px;
        border-radius: 8px;
        border: none;
        background: #ef4444;
        color: white;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        font-weight: 600;
        font-size: 14px;
        transition: all 0.3s ease;
    }

    .btn-delete:hover {
        background: #dc2626;
        transform: scale(1.05);
    }

    .btn-delete .material-icons {
        font-size: 20px;
    }

    /* Responsive */
    @media (max-width: 768px) {
        .form-grid {
            grid-template-columns: 1fr;
        }

        .oferta-titulo-section {
            flex-direction: column;
            align-items: flex-start;
        }

        .oferta-info-grid {
            grid-template-columns: 1fr;
        }

        .oferta-footer {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
        }

        .btn-delete {
            width: 100%;
            justify-content: center;
        }
    }
</style>