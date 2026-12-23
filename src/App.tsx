import { useState, type ReactNode } from 'react'
import CapturePage from './components/CapturePage'
import OutcomePage from './components/OutcomePage'
import PortraitSelectionPage, { type PortraitVersion } from './components/PortraitSelectionPage'
import ResultPage from './components/ResultPage'
import SelectionPage from './components/SelectionPage'
import WelcomePage from './components/WelcomePage'
import { getResult, type Answer } from './quiz'

function PhotoboothLayout({ children, printingPhoto }: { children: ReactNode; printingPhoto: boolean }) {
  return (
    <div className={`relative isolate @container aspect-2160/3840 w-[min(100%,56.25dvh)] font-heading ${printingPhoto ? 'print:hidden' : ''}`}>
      <header className="absolute inset-x-[4.75%] top-[5%] z-10">
        <img
          className="block h-auto w-full"
          src={import.meta.env.BASE_URL + 'images/frame_1/partner.png'}
          width={2781}
          height={217}
          alt="Ban tổ chức và đối tác: VietSuccess, A Brainy Chat, AIS Saigon, Là Việt Coffee, ADV Digital và Leon Dio"
        />
      </header>
      <main className="absolute inset-0">{children}</main>
      <footer className="absolute inset-x-[9.25%] bottom-[4.25%] z-10 flex justify-between gap-[2cqw] border-t-[max(1px,0.58cqw)] border-solid border-brain-violet pt-[3.4cqw] text-[3.5cqw]/[1.2] tracking-wide whitespace-nowrap">
        <span className="text-brain-lime">BRAIN ON</span>
        <span>PHOTOBOOTH <span className="text-[#ed1c24]">ADV DIGITAL</span></span>
      </footer>
    </div>
  )
}

function App() {
  const [page, setPage] = useState<'welcome' | 'selection' | 'result' | 'portrait' | 'capture' | 'outcome'>('welcome')
  const [answers, setAnswers] = useState<[Answer, Answer, Answer]>()
  const [portraitVersion, setPortraitVersion] = useState<PortraitVersion>()
  const [photo, setPhoto] = useState<string>()

  return (
    <PhotoboothLayout printingPhoto={page === 'outcome'}>
      {page === 'welcome' && <WelcomePage onStart={() => setPage('selection')} />}
      {page === 'selection' && (
        <SelectionPage
          answers={answers ?? []}
          onBack={() => {
            setAnswers(undefined)
            setPortraitVersion(undefined)
            setPage('welcome')
          }}
          onSubmit={(selected) => {
            setAnswers(selected)
            setPage('result')
          }}
        />
      )}
      {page === 'result' && answers && (
        <ResultPage
          result={getResult(answers)}
          onBack={() => setPage('selection')}
          onContinue={() => setPage('portrait')}
        />
      )}
      {page === 'portrait' && (
        <PortraitSelectionPage
          version={portraitVersion}
          onSelect={setPortraitVersion}
          onBack={() => setPage('result')}
          onContinue={() => setPage('capture')}
        />
      )}
      {page === 'capture' && (
        <CapturePage
          onBack={() => setPage('portrait')}
          onContinue={(capturedPhoto) => {
            setPhoto(capturedPhoto)
            setPage('outcome')
          }}
        />
      )}
      {page === 'outcome' && photo && (
        <OutcomePage
          photo={photo}
          onClose={() => {
            setPhoto(undefined)
            setAnswers(undefined)
            setPortraitVersion(undefined)
            setPage('welcome')
          }}
        />
      )}
    </PhotoboothLayout>
  )
}

export default App
