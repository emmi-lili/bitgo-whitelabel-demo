import { useRef } from 'react'
import { IdCardIcon, CarIcon, CameraIcon, UploadIcon } from './icons'

export type DocType = 'id' | 'license'

const DOC_LABEL: Record<DocType, string> = {
  id: 'Documento de identidad',
  license: 'Licencia de conducir',
}

/** Step 2 — pick a document type, then capture or upload a photo of it. */
export default function DocumentStep({
  docType,
  image,
  onDocType,
  onImage,
}: {
  docType: DocType
  image: string | null
  onDocType: (t: DocType) => void
  onImage: (src: string | null) => void
}) {
  const captureRef = useRef<HTMLInputElement>(null)
  const uploadRef = useRef<HTMLInputElement>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onImage(URL.createObjectURL(file))
    e.target.value = ''
  }

  return (
    <div className="px-6 pt-2">
      <h1 className="text-[26px] leading-tight font-extrabold text-neutral-900 tracking-tight">
        Verifica tu documento
      </h1>
      <p className="text-[14px] text-neutral-500 mt-2">
        Elige un documento y toma una foto o súbela desde tu dispositivo.
      </p>

      {/* Document type selector */}
      <div className="mt-6 grid grid-cols-2 gap-1.5 p-1 bg-[#E9ECF1] rounded-full">
        {(['id', 'license'] as DocType[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onDocType(t)}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-full text-[13px] font-bold transition active:scale-[0.98] ${
              docType === t
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            {t === 'id' ? <IdCardIcon className="w-4 h-4" /> : <CarIcon className="w-4 h-4" />}
            {t === 'id' ? 'Identidad' : 'Licencia'}
          </button>
        ))}
      </div>

      {/* Preview / dropzone */}
      <div className="mt-5 rounded-3xl bg-white card-shadow p-3">
        <div className="relative rounded-2xl overflow-hidden bg-[#F1F2F5] aspect-[1.58/1] flex items-center justify-center">
          {image ? (
            <>
              <img src={image} alt="Vista previa del documento" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => onImage(null)}
                className="absolute top-2 right-2 px-3 py-1.5 rounded-full bg-black/55 text-white text-[12px] font-semibold backdrop-blur-sm hover:bg-black/70 active:scale-95 transition"
              >
                Quitar
              </button>
            </>
          ) : (
            <div className="text-center px-6">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-white flex items-center justify-center shadow-sm">
                {docType === 'id' ? (
                  <IdCardIcon className="w-6 h-6 text-neutral-400" />
                ) : (
                  <CarIcon className="w-6 h-6 text-neutral-400" />
                )}
              </div>
              <p className="text-[13px] font-semibold text-neutral-500 mt-3">
                {DOC_LABEL[docType]}
              </p>
              <p className="text-[12px] text-neutral-400 mt-0.5">
                Asegúrate de que se lea con claridad
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Capture / upload actions */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => captureRef.current?.click()}
          className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-white text-neutral-900 font-bold text-[14px] card-shadow hover:bg-neutral-50 active:scale-[0.98] transition"
        >
          <CameraIcon className="w-5 h-5" />
          Tomar foto
        </button>
        <button
          type="button"
          onClick={() => uploadRef.current?.click()}
          className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-white text-neutral-900 font-bold text-[14px] card-shadow hover:bg-neutral-50 active:scale-[0.98] transition"
        >
          <UploadIcon className="w-5 h-5" />
          Subir archivo
        </button>
      </div>

      <input
        ref={captureRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFile}
        className="hidden"
      />
      <input ref={uploadRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
    </div>
  )
}
