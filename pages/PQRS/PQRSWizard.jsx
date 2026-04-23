import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import ProgressBar from "./components/ProgressBar";
import { sendPQRS } from "./services/pqrsApi";

const SECRETARIAS = [
  "SECRETARÍA DE DESARROLLO RURAL Y MEDIO AMBIENTE",
  "SECRETARÍA DE SALUD",
  "SECRETARÍA DE HACIENDA",
  "SECRETARÍA DE GOBIERNO",
  "SECRETARÍA DE PLANEACIÓN E INFRAESTRUCTURA",
];

const TIPO_SOLICITANTE = ["Persona natural", "Persona jurídica", "Anónimo"];
const CLASIFICACION = ["Petición", "Queja", "Reclamo", "Sugerencia", "Felicitación"];
const METODO_RESPUESTA = ["Correo electrónico", "Carta física", "Telefónica", "Presencial"];

function Step1({ register, errors }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="col-span-2">
        <h3 className="text-base font-bold">Datos de la solicitud</h3>
      </div>

      <div>
        <label className="block text-sm font-medium">Secretaría a recibir</label>
        <select {...register("secretaria", { required: true })} className="mt-1 w-full border rounded p-2">
          <option value="">Seleccione…</option>
          {SECRETARIAS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Tipo del solicitante</label>
        <select {...register("tipo_solicitante", { required: true })} className="mt-1 w-full border rounded p-2">
          <option value="">Seleccione…</option>
          {TIPO_SOLICITANTE.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Asunto de interés</label>
        <input {...register("asunto_interes", { required: true })} className="mt-1 w-full border rounded p-2" />
      </div>

      <div>
        <label className="block text-sm font-medium">Clasificación</label>
        <select {...register("clasificacion", { required: true })} className="mt-1 w-full border rounded p-2">
          <option value="">Seleccione…</option>
          {CLASIFICACION.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Método de recepción de la respuesta</label>
        <select {...register("metodo_respuesta", { required: true })} className="mt-1 w-full border rounded p-2">
          <option value="">Seleccione…</option>
          {METODO_RESPUESTA.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="col-span-2">
        <h3 className="text-base font-bold mt-4">Información personal</h3>
      </div>

      <div>
        <label className="block text-sm font-medium">Tipo de documento</label>
        <select {...register("tipo_documento", { required: true })} className="mt-1 w-full border rounded p-2">
          <option value="">Seleccione…</option>
          <option>CC</option><option>TI</option><option>CE</option><option>NIT</option><option>Pasaporte</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">N° Documento</label>
        <input {...register("documento", { required: true, pattern: /^[0-9A-Za-z\-\.]{5,20}$/ })} className="mt-1 w-full border rounded p-2" />
      </div>

      <div>
        <label className="block text-sm font-medium">Primer Nombre</label>
        <input {...register("primer_nombre", { required: true })} className="mt-1 w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Segundo Nombre</label>
        <input {...register("segundo_nombre")} className="mt-1 w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Primer Apellido</label>
        <input {...register("primer_apellido", { required: true })} className="mt-1 w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Segundo Apellido</label>
        <input {...register("segundo_apellido")} className="mt-1 w-full border rounded p-2" />
      </div>
    </div>
  );
}

function Step2({ register, setValue }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="col-span-2">
        <h3 className="text-base font-bold">Información personal adicional</h3>
      </div>


      <div>
        <label className="block text-sm font-medium">Correo electrónico</label>
        <input type="email" {...register("email", { required: true })} className="mt-1 w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Número Teléfono Contacto</label>
        <input {...register("telefono")} className="mt-1 w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Razón social</label>
        <input {...register("razon_social")} className="mt-1 w-full border rounded p-2" />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium">Descripción</label>
        <textarea rows={5} {...register("descripcion", { required: true })} className="mt-1 w-full border rounded p-2" />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium">Documentos adjuntos</label>
        <input type="file" multiple onChange={(e)=> setValue("files", Array.from(e.target.files||[]))} className="mt-1" />
      </div>
    </div>
  );
}

function Step3({ register, deps, cities }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="col-span-2">
        <h3 className="text-base font-bold">Información de residencia</h3>
      </div>
      <div>
        <label className="block text-sm font-medium">País</label>
        <input {...register("pais", { required: true })} className="mt-1 w-full border rounded p-2" defaultValue="Colombia" />
      </div>
      <div>
        <label className="block text-sm font-medium">Departamento</label>
        <select {...register("departamento", { required: true })} className="mt-1 w-full border rounded p-2">
          <option value="">Seleccione…</option>
          {deps.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Ciudad</label>
        <select {...register("ciudad", { required: true })} className="mt-1 w-full border rounded p-2">
          <option value="">Seleccione…</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Barrio/Vereda/Corregimiento</label>
        <input {...register("barrio_vereda")} className="mt-1 w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Dirección</label>
        <input {...register("direccion")} className="mt-1 w-full border rounded p-2" />
      </div>
    </div>
  );
}

export default function PQRSWizard() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const methods = useForm({ defaultValues: {} });
  const { register, handleSubmit, setValue } = methods;

  const deps = ["Putumayo", "Caldas"];
  const cities = ["Villagarzón", "Mocoa", "Manizales"];

  const next = () => setStep(s => Math.min(3, s+1));
  const prev = () => setStep(s => Math.max(1, s-1));

  const onSubmit = async (values) => {
    try {
      setSubmitting(true);
      const files = values.files || [];
      const payload = { ...values };
      delete payload.files;
      const r = await sendPQRS(payload, files);
      setResult(r);
    } catch (e) {
      alert("Error: " + e.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="max-w-3xl mx-auto p-4">
        <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-6">
          <h2 className="text-xl font-bold text-emerald-700">¡Solicitud recibida!</h2>
          <p className="mt-2">Radicado: <span className="font-mono">{result.radicado}</span></p>
          <p className="text-sm text-gray-600 mt-2">Se ha enviado un acuse de recibo a su correo (si fue proporcionado).</p>
        </div>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl mx-auto p-4 space-y-6">
        <ProgressBar step={step} total={3} />

        {step === 1 && <Step1 register={register} />}
        {step === 2 && <Step2 register={register} setValue={setValue} />}
        {step === 3 && <Step3 register={register} deps={deps} cities={cities} />}

        <div className="flex gap-3 justify-between pt-2">
          <button type="button" onClick={prev} disabled={step===1} className="px-4 py-2 rounded-lg border">
            Atrás
          </button>
          {step < 3 ? (
            <button type="button" onClick={next} className="px-4 py-2 rounded-lg bg-emerald-600 text-white">
              Siguiente
            </button>
          ) : (
            <button disabled={submitting} className="px-4 py-2 rounded-lg bg-emerald-600 text-white">
              {submitting ? "Enviando..." : "Enviar solicitud"}
            </button>
          )}
        </div>

        <p className="text-xs text-gray-500">
          Al enviar acepta el tratamiento de datos personales conforme a la política de privacidad.
        </p>
      </form>
    </FormProvider>
  );
}
