import type { FormEvent } from 'react'

const assets = import.meta.env.BASE_URL + 'images/'
const frame = assets + 'frame_4/'

export type PortraitVersion = 'female' | 'male'

const versions = [
  { value: 'female', label: 'Nữ' },
  { value: 'male', label: 'Nam' },
] as const

function PortraitSelectionPage({ version, onSelect, onBack, onContinue }: {
  version: PortraitVersion | undefined
  onSelect: (version: PortraitVersion) => void
  onBack: () => void
  onContinue: () => void
}) {
  function confirmVersion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (version) onContinue()
  }

  return (
    <section className="absolute inset-0" aria-labelledby="portrait-title">
      <img src={frame + 'background.png'} alt="" className="absolute inset-0 h-full w-full" />
      <h1 id="portrait-title" className="absolute top-[14.9%] left-[7.3%] w-[76.5%]">
        <img
          src={assets + 'F4 - Tagline_.png'}
          width={2350}
          height={937}
          alt="Cá nhân hóa ảnh – Chọn giới tính"
        />
      </h1>
      <p id="portrait-description" className="sr-only">Chọn phiên bản hình ảnh bạn muốn tạo.</p>

      <form onSubmit={confirmVersion} aria-describedby="portrait-description">
        <div className="absolute inset-x-[7.25%] top-[35.15%] flex justify-between">
          <button type="button" onClick={onBack} className="w-[47.2%] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <img src={frame + 'back_btn.png'} width={1242} height={361} alt="Quay lại" />
          </button>
          <button type="submit" className="w-[47.2%] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <img src={frame + 'continue_btn.png'} width={1242} height={361} alt="Tiếp tục" />
          </button>
        </div>

        <fieldset className="absolute inset-x-[5.15%] top-[46.3%] grid grid-cols-2">
          <legend className="sr-only">Phiên bản hình ảnh</legend>
          {versions.map(({ value, label }) => (
            <label key={value} className="relative block cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="portrait-version"
                value={value}
                checked={version === value}
                required
                onChange={() => onSelect(value)}
              />
              <img src={frame + value + '.png'} width={1381} height={2013} alt={label} className="w-full" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-[4.2%] inset-y-[2.8%] peer-checked:ring-[0.4cqw] peer-checked:ring-brain-violet peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white" />
            </label>
          ))}
        </fieldset>

      </form>
    </section>
  )
}

export default PortraitSelectionPage
