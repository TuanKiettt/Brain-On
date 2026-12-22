import type { FormEvent } from 'react'
import { answerLetters, type Answer } from '../quiz'

const assets = import.meta.env.BASE_URL + 'images/'
const frame = assets + 'frame_2/'

const questions = [
  {
    title: 'Khi bắt đầu một việc mới, bạn thường…',
    answers: [
      'Tìm hiểu kỹ, tự phân tích rồi mới quyết định cách làm',
      'Quan sát mọi người xung quanh, xem ai cần kết nối hay phối hợp',
      'Hào hứng khám phá, thử cái mới để xem mình học được gì',
      'Loại bớt yếu tố gây xao nhãng để tập trung vào điều quan trọng nhất.',
    ],
  },
  {
    title: 'Trong một buổi thảo luận nhóm, bạn thường là người…',
    answers: [
      'Đưa ra góc nhìn riêng và phân tích vấn đề',
      'Lắng nghe, kết nối ý kiến để mọi người hiểu nhau hơn',
      'Gợi mở ý tưởng mới, đặt thêm câu hỏi để mở rộng vấn đề',
      'Kéo mọi người quay lại trọng tâm khi cuộc trò chuyện bị lan man',
    ],
  },
  {
    title: 'Khi gặp một tình huống khó, phản xạ đầu tiên của bạn là…',
    answers: [
      'Dừng lại suy nghĩ, cân nhắc hướng đi hợp lý nhất',
      'Tìm cách hiểu cảm xúc và góc nhìn của những người liên quan',
      'Xem đây là cơ hội để thử cách tiếp cận mới',
      'Giữ bình tĩnh, chặn bớt nhiễu để xử lý từng việc một',
    ],
  },
]

function SelectionPage({ answers, onBack, onSubmit }: {
  answers: readonly Answer[]
  onBack: () => void
  onSubmit: (answers: [Answer, Answer, Answer]) => void
}) {
  function submitAnswers(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const [first, second, third] = questions.map((_, index) =>
      answerLetters.find((letter) => letter === form.get('question-' + index)),
    )

    if (first && second && third) {
      onSubmit([first, second, third])
    }
  }

  return (
    <section
      className="absolute inset-0 bg-[url('/images/frame_2/background.png')] bg-size-[100%_100%] bg-center bg-no-repeat"
      aria-labelledby="selection-title"
    >
      <h1 id="selection-title" className="absolute top-[13.6%] left-[7.4%] w-[76%]">
        <img
          src={assets + 'F2-Tagline.png'}
          width={2336}
          height={373}
          alt="Bộ não của bạn vận hành thế nào?"
        />
      </h1>

      <form onSubmit={submitAnswers}>
        <div className="absolute inset-x-[7.35%] top-[21.75%] flex justify-between">
          <button type="button" onClick={onBack} className="w-[47.2%] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <img src={frame + 'back_btn.png'} width={1242} height={361} alt="Quay lại" />
          </button>
          <button type="submit" className="w-[47.2%] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <img src={frame + 'continue_btn.png'} width={1242} height={361} alt="Tiếp tục" />
          </button>
        </div>

        <div className="absolute inset-x-[9.7%] top-[29.4%] bottom-[9.35%] grid grid-rows-3 gap-[1.05cqw]">
          {questions.map((question, index) => (
            <div
              key={question.title}
              role="group"
              aria-labelledby={'question-' + index}
              className="relative flex flex-col justify-center gap-[1.15cqw] bg-[url('/images/frame_2/total_frame.png')] bg-size-[100%_100%] bg-no-repeat px-[10.1cqw]"
            >
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 font-sans text-[11.25cqw]/none text-brain-violet [-webkit-text-stroke:1.65cqw_white] [paint-order:stroke_fill]"
              >
                {index + 1}
              </span>
              <h2
                id={'question-' + index}
                className="mx-auto max-w-[62cqw] text-center text-[2.56cqw]/[1.18] tracking-wide text-brain-violet uppercase"
              >
                {question.title}
              </h2>

              <div className="grid">
                {question.answers.map((answer, answerIndex) => (
                  <label key={answer} className="relative block cursor-pointer">
                    <input
                      className="peer sr-only"
                      type="radio"
                      name={'question-' + index}
                      value={answerLetters[answerIndex]}
                      defaultChecked={answers[index] === answerLetters[answerIndex]}
                      required
                    />
                    <span className="grid h-[5.8cqw] grid-cols-[4.9cqw_1fr] items-center gap-[1.25cqw] rounded-full bg-[url('/images/frame_2/choice_frame.png')] bg-size-[100%_100%] bg-no-repeat pr-[2.8cqw] pb-[0.52cqw] text-[#13150e] peer-checked:ring-[0.24cqw] peer-checked:ring-brain-violet peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brain-violet">
                      <span className="text-center font-sans text-[1.95cqw]/none text-brain-lime">{answerLetters[answerIndex]}</span>
                      <span className="text-[1.43cqw]/[1.24] tracking-wide uppercase">{answer}</span>
                    </span>
                  </label>
                ))}
              </div>
              {index === 0 && (
                <img
                  src={frame + 'left.png'}
                  width={528}
                  height={413}
                  alt=""
                  className="pointer-events-none absolute bottom-[-6.6cqw] left-[-7.5cqw] w-[17.2cqw]"
                />
              )}
            </div>
          ))}
        </div>
        <img
          src={frame + 'right.png'}
          width={417}
          height={319}
          alt=""
          className="pointer-events-none absolute top-[46.55%] right-[2.5%] w-[13.6%]"
        />
      </form>
    </section>
  )
}

export default SelectionPage
