const assets = import.meta.env.BASE_URL + 'images/frame_1/'

function WelcomePage({ onStart }: { onStart?: () => void }) {
  return (
    <section
      className="absolute inset-0 bg-[url('/images/frame_1/frame1_background.png')] bg-size-[100%_100%] bg-center bg-no-repeat"
      aria-labelledby="welcome-title"
    >
      <h1 className="absolute top-[14.25%] right-[8.2%] left-[8.9%]" id="welcome-title">
        <img
          className="block h-auto w-full"
          src={assets + 'tagline.png'}
          width={2546}
          height={914}
          alt="Workshop Series Brain On – Bật não lên"
        />
      </h1>
      <p className="absolute top-[33.1%] left-[10.25%] flex items-center gap-[2.6cqw] text-[3.45cqw]/[1.45] tracking-[0.045em] uppercase before:h-[7.8cqw] before:w-[max(1px,0.17cqw)] before:bg-brain-lime">
        <span>
          Phát triển nguồn vốn não bộ<br />
          để sống hiệu quả và hạnh phúc hơn
        </span>
      </p>
      <button
        className="absolute top-[40.25%] left-[15.15%] w-[70.6%] rounded-full enabled:cursor-pointer focus-visible:outline-[max(2px,0.35cqw)] focus-visible:outline-offset-[0.65cqw] focus-visible:outline-white"
        type="button"
        onClick={onStart}
        disabled={!onStart}
      >
        <img className="block h-auto w-full" src={assets + 'start_btn.png'} width={2169} height={630} alt="Sẵn sàng" />
      </button>
    </section>
  )
}

export default WelcomePage
