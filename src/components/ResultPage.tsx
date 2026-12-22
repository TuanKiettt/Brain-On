import type { Answer } from '../quiz'

const assets = import.meta.env.BASE_URL + 'images/'

const results = {
  A: {
    folder: 'frame_3.1',
    title: '3.1 - Text tư duy độc lập.png',
    alt: 'Bạn là người có tư duy độc lập – The Strategist',
  },
  B: {
    folder: 'frame_3.2',
    title: '3.2 - Tagline  Kết nối_.png',
    alt: 'Bạn là người kết nối thấu hiểu – The Connector',
  },
  C: {
    folder: 'frame_3.3',
    title: '3.3 - Tagline khám phá tri thức_.png',
    alt: 'Bạn là người khám phá tri thức – The Explorer',
  },
  D: {
    folder: 'frame_3.4',
    title: '3.4 -  Tagline làm chủ.png',
    alt: 'Bạn là người làm chủ sự chú tâm – The Focused Mind',
  },
} satisfies Record<Answer, { folder: string; title: string; alt: string }>

function ResultPage({ result, onBack, onContinue }: {
  result: Answer
  onBack: () => void
  onContinue?: () => void
}) {
  const { folder, title, alt } = results[result]
  const frame = assets + folder + '/'

  return (
    <section className="absolute inset-0" aria-labelledby="result-title">
      <img src={frame + 'background.png'} alt="" className="absolute inset-0 h-full w-full" />
      <img src={frame + 'icon.png'} alt="" className="absolute top-[14.95%] left-[48.4%] w-[44.35%]" />
      <h1 id="result-title" className="absolute top-[15.1%] left-[6.5%] h-[17.2%]">
        <img src={assets + title} alt={alt} className="h-full w-auto max-w-none" />
      </h1>
      <img src={frame + 'tagline.png'} alt="" className="pointer-events-none absolute top-[41.7%] left-[6%] z-20 w-[90.2%]" />
      <div className="absolute inset-x-[7.25%] top-[35.15%] flex justify-between">
        <button type="button" onClick={onBack} className="w-[47.2%] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <img src={frame + 'back_btn.png'} alt="Quay lại" className="w-full" />
        </button>
        <button type="button" onClick={onContinue} disabled={!onContinue} className="w-[47.2%] rounded-full enabled:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <img src={frame + 'continue_btn.png'} alt="Tiếp tục" className="w-full" />
        </button>
      </div>
    </section>
  )
}

export default ResultPage
