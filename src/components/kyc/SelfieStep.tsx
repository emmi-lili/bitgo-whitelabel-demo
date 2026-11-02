import { useEffect, useRef, useState } from 'react'
import { CameraIcon, UploadIcon } from './icons'

/**
 * Step 3 — a quick selfie. Opens the device camera live (getUserMedia) with a
 * front-facing preview and an in-app shutter, mirrored like a native selfie.
 * Falls back to a file picker if the camera is unavailable or denied.
 */
export default function SelfieStep({
  image,
  active,
  onImage,
}: {
  image: string | null
  active: boolean
  onImage: (src: string | null) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const [live, setLive] = useState(false)
  const [starting, setStarting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setLive(false)
  }

  // Release the camera when leaving this step or unmounting.
  useEffect(() => {
    if (!active) stopCamera()
    return stopCamera
  }, [active])

  const startCamera = async () => {
    setError(null)
    if (!navigator.mediaDevices?.getUserMedia) {
      fileRef.current?.click()
      return
    }
    setStarting(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      onImage(null)
      setLive(true)
    } catch {
      setError('No pudimos abrir la cámara. Sube una foto en su lugar.')
    } finally {
      setStarting(false)
    }
  }

  const capture = () => {
    const video = videoRef.current
    if (!video) return
    const size = Math.min(video.videoWidth, video.videoHeight)
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    if (ctx) {
      // Mirror horizontally so the saved selfie matches the live preview.
      ctx.translate(size, 0)
      ctx.scale(-1, 1)
      ctx.drawImage(
        video,
        (video.videoWidth - size) / 2,
        (video.videoHeight - size) / 2,
        size,
        size,
        0,
        0,
        size,
        size,
      )
      onImage(canvas.toDataURL('image/jpeg', 0.9))
    }
    stopCamera()
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      stopCamera()
      onImage(URL.createObjectURL(file))
    }
    e.target.value = ''
  }

  const retake = () => {
    onImage(null)
    startCamera()
  }

  return (
    <div className="px-6 pt-2 flex flex-col items-center text-center">
      <h1 className="text-[26px] leading-tight font-extrabold text-neutral-900 tracking-tight">
        Una selfie rápida
      </h1>
      <p className="text-[14px] text-neutral-500 mt-2 max-w-[18rem]">
        Mira a la cámara en un lugar bien iluminado. La usamos para confirmar que eres tú.
      </p>

      <button
        type="button"
        onClick={() => (live ? capture() : !image && startCamera())}
        disabled={starting}
        className="mt-9 relative w-56 h-56 rounded-full active:scale-[0.99] transition disabled:opacity-80"
      >
        {/* Dashed guide ring */}
        <span className="absolute inset-0 rounded-full border-2 border-dashed border-neutral-300" />
        <span className="absolute inset-2 rounded-full overflow-hidden bg-[#F1F2F5] flex items-center justify-center">
          {/* Live camera feed (mirrored); hidden until streaming */}
          <video
            ref={videoRef}
            playsInline
            muted
            className={`absolute inset-0 w-full h-full object-cover -scale-x-100 ${live ? '' : 'hidden'}`}
          />
          {image ? (
            <img src={image} alt="Vista previa de la selfie" className="w-full h-full object-cover" />
          ) : !live ? (
            <span className="flex flex-col items-center">
              <CameraIcon className="w-10 h-10 text-neutral-400" />
              <span className="text-[12.5px] font-semibold text-neutral-400 mt-2">
                {starting ? 'Abriendo cámara…' : 'Tocar para abrir la cámara'}
              </span>
            </span>
          ) : null}
        </span>

        {/* Shutter ring while live */}
        {live && (
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white shadow-lg ring-4 ring-[#121316] flex items-center justify-center">
            <span className="w-11 h-11 rounded-full bg-[#121316]" />
          </span>
        )}
      </button>

      {error && <p className="mt-5 text-[12.5px] font-medium text-red-500 max-w-[16rem]">{error}</p>}

      <div className="mt-6 flex items-center justify-center gap-2">
        {image && (
          <button
            type="button"
            onClick={retake}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-700 text-[13px] font-semibold card-shadow hover:bg-neutral-50 active:scale-95 transition"
          >
            <CameraIcon className="w-4 h-4" />
            Volver a tomar
          </button>
        )}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-700 text-[13px] font-semibold card-shadow hover:bg-neutral-50 active:scale-95 transition"
        >
          <UploadIcon className="w-4 h-4" />
          Subir foto
        </button>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="user"
        onChange={handleFile}
        className="hidden"
      />
    </div>
  )
}
