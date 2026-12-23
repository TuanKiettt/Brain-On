import { useEffect, useRef, useState } from 'react'

const assets = import.meta.env.BASE_URL + 'images/'
const frame = assets + 'frame_5/'
const buttonClass = 'w-[47.2%] rounded-full enabled:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

function CapturePage({ onBack, onContinue }: {
  onBack: () => void
  onContinue: (photo: string) => void
}) {
  const preview = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)
  const [photo, setPhoto] = useState<string>()
  const [countdown, setCountdown] = useState<number>()

  useEffect(() => {
    const video = preview.current
    if (!video || photo) return

    let disposed = false
    let stream: MediaStream | undefined

    async function startCamera(element: HTMLVideoElement) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1920 }, height: { ideal: 1080 } },
          audio: false,
        })
        if (disposed) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }

        element.srcObject = stream
        await element.play()
        if (!disposed) setStatus('ready')
      } catch {
        stream?.getTracks().forEach((track) => track.stop())
        if (!disposed) setStatus('error')
      }
    }

    void startCamera(video)
    return () => {
      disposed = true
      video.srcObject = null
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [attempt, photo])

  useEffect(() => {
    if (countdown === undefined) return

    const timer = window.setTimeout(() => {
      if (countdown > 1) {
        setCountdown(countdown - 1)
        return
      }

      setCountdown(undefined)
      const video = preview.current
      if (!video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return

      const bounds = video.getBoundingClientRect()
      const ratio = bounds.width / bounds.height
      const width = Math.min(video.videoWidth, Math.round(video.videoHeight * ratio))
      const height = Math.min(video.videoHeight, Math.round(video.videoWidth / ratio))
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext('2d')
      if (!context) return

      context.drawImage(video, (video.videoWidth - width) / 2, (video.videoHeight - height) / 2, width, height, 0, 0, width, height)
      setPhoto(canvas.toDataURL('image/jpeg', 0.95))
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [countdown])

  function restartCamera() {
    setStatus('loading')
    setPhoto(undefined)
    setAttempt((previous) => previous + 1)
  }

  return (
    <section className="absolute inset-0 bg-black" aria-labelledby="capture-title">
      <img src={assets + 'F5 - BG chụp.png'} alt="" className="absolute inset-0 h-full w-full" />
      <h1 id="capture-title" className="absolute top-[14.55%] left-[7.25%] w-[87.24%]">
        <img src={assets + 'F5 - Tagline_.png'} width={2681} height={937} alt="AI Photobooth – Sẵn sàng tỏa sáng! Đứng vào giữa khung và nhìn thẳng về camera." />
      </h1>

      <div className="absolute inset-x-[7.25%] top-[35.15%] flex justify-between">
        <button type="button" onClick={photo ? restartCamera : onBack} className={buttonClass}>
          {photo ? (
            <img src={assets + 'F6 - Chụp lại_.png'} width={836} height={243} alt="Chụp lại" className="w-full" />
          ) : (
            <img src={frame + 'back_btn.png'} width={1242} height={361} alt="Quay lại" />
          )}
        </button>
        <button type="button" onClick={photo ? () => onContinue(photo) : status === 'error' ? restartCamera : () => setCountdown(3)} disabled={countdown !== undefined || (!photo && status === 'loading')} className={buttonClass}>
          {photo ? (
            <img src={frame + 'continue_btn.png'} width={1242} height={361} alt="Tiếp tục" />
          ) : status === 'error' ? (
            <span className="grid aspect-1242/361 place-items-center rounded-full bg-brain-lime font-sans text-[4.5cqw] text-brain-violet uppercase">
              Thử lại
            </span>
          ) : (
            <img src={frame + 'capture_btn.png'} width={1242} height={361} alt="Chụp ảnh" />
          )}
        </button>
      </div>

      <div className="absolute inset-x-[20.8%] top-[47%] bottom-[16%] overflow-hidden rounded-[4.45cqw] bg-black">
        <video ref={preview} autoPlay muted playsInline aria-label="Hình xem trước từ camera" className="h-full w-full object-cover" />
        {photo && <img src={photo} alt="Ảnh vừa chụp" className="absolute inset-0 h-full w-full object-cover" />}
        {countdown !== undefined && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/35 font-sans text-[22cqw]/none text-brain-lime" role="status">
            <span className="sr-only">Chụp ảnh sau </span>{countdown}<span className="sr-only"> giây</span>
          </div>
        )}
        <p role="status" className="sr-only">{photo && 'Đã chụp ảnh.'}</p>
        {!photo && status !== 'ready' && (
          <p role="status" className="absolute inset-0 grid place-items-center px-[5cqw] text-center text-[2.6cqw]">
            {status === 'loading'
              ? 'Đang mở camera…'
              : 'Không thể mở camera. Kiểm tra kết nối và quyền truy cập, rồi chọn Thử lại.'}
          </p>
        )}
      </div>
    </section>
  )
}

export default CapturePage
