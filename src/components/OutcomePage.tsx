import { createPortal } from 'react-dom'

const assets = import.meta.env.BASE_URL + 'images/'
const frame = assets + 'frame_6/'
const buttonClass = 'w-[31.1%] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

function OutcomePage({ photo, onClose }: {
  photo: string
  onClose: () => void
}) {
  return (
    <section className="absolute inset-0 print:hidden" aria-labelledby="outcome-title">
      <img src={frame + 'BG cho F4-5-6.png'} alt="" className="absolute inset-0 h-full w-full" />
      <h1 id="outcome-title" className="absolute top-[14.55%] left-[7.25%] w-[78.9%]">
        <img src={assets + 'F6 - Tagline_.png'} width={2424} height={803} alt="Your Brain On Portrait – Ảnh của bạn" />
      </h1>

      <div className="absolute inset-x-[6.25%] top-[30.85%] flex justify-between">
        <button type="button" onClick={onClose} className={buttonClass}>
          <img src={frame + 'close_btn.png'} width={836} height={243} alt="Đóng" />
        </button>
        <button type="button" onClick={onClose} className={`${buttonClass} grid aspect-[836/243] place-items-center bg-brain-lime font-sans text-[3.3cqw]/none text-brain-violet uppercase`}>
          Chơi lại
        </button>
        <button type="button" onClick={() => window.print()} className={buttonClass}>
          <img src={frame + 'print_btn.png'} width={836} height={243} alt="In ảnh" />
        </button>
      </div>

      <div className="absolute inset-x-[21.1%] top-[37.9%] bottom-[14.25%] overflow-hidden rounded-[0.85cqw] border-[0.7cqw] border-brain-lime bg-black shadow-[0_0_2.2cqw_#d7f75b66]">
        <img src={photo} alt="Ảnh vừa chụp" className="h-full w-full object-cover" />
      </div>
      {createPortal(
        <img src={photo} alt="Ảnh vừa chụp" className="hidden print:fixed print:inset-0 print:block print:h-full print:w-full print:object-contain" />,
        document.body,
      )}
    </section>
  )
}

export default OutcomePage
