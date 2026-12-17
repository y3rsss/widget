import { useEffect, useRef } from 'react'
import { clinicAddress, services } from './data/clinic'
import { useBooking } from './useBooking'
import { Icon } from './components/Icon'
import { Stepper } from './components/Stepper'
import { ServiceStep } from './components/ServiceStep'
import { DoctorStep } from './components/DoctorStep'
import { TimeStep } from './components/TimeStep'
import { ReviewStep } from './components/ReviewStep'
import { Summary } from './components/Summary'
import './App.css'

const headings = [
  'Выберите услугу',
  'Выберите врача',
  'Выберите удобное время',
  'Проверьте запись',
]
const subheadings = [
  'Начните с услуги, которая вам нужна.',
  'Специалисты, которые принимают по выбранной услуге.',
  'Время указано по Астане (UTC+5).',
  'Убедитесь, что все данные указаны верно.',
]

export function App() {
  const {
    days,
    step,
    service,
    doctor,
    day,
    time,
    confirmed,
    eligibleDoctors,
    slots,
    canContinue,
    firstAvailableDay,
    chooseService,
    chooseDoctor,
    chooseDay,
    chooseTime,
    goToStep,
    back,
    next,
    reset,
  } = useBooking()
  const heading = useRef<HTMLHeadingElement>(null)
  const mounted = useRef(false)

  useEffect(() => {
    if (mounted.current) heading.current?.focus()
    else mounted.current = true
  }, [step, confirmed])

  return (
    <main className={`page ${confirmed ? 'done' : ''}`}>
      <div className="intro">
        <h1>Онлайн-запись</h1>
        <p>Запишитесь на приём в удобное для вас время.</p>
      </div>
      <div className="shell">
        <div className="workspace card">
          <Stepper step={step} confirmed={confirmed} onSelect={goToStep} />
          <section className="content" aria-labelledby="step-heading">
            {confirmed && (
              <div className="success-icon">
                <Icon name="check" size={30} />
              </div>
            )}
            <h2 id="step-heading" ref={heading} tabIndex={-1}>
              {confirmed ? 'Запись подтверждена' : headings[step]}
            </h2>
            <p className="subheading">
              {confirmed
                ? 'Приходите за 10 минут до начала приёма.'
                : subheadings[step]}
            </p>
            {step === 0 && (
              <ServiceStep
                services={services}
                selected={service}
                onSelect={chooseService}
              />
            )}
            {step === 1 && (
              <DoctorStep
                doctors={eligibleDoctors}
                selected={doctor}
                firstAvailableDay={firstAvailableDay}
                onSelect={chooseDoctor}
              />
            )}
            {step === 2 && (
              <TimeStep
                days={days}
                day={day}
                slots={slots}
                time={time}
                onDaySelect={chooseDay}
                onTimeSelect={chooseTime}
              />
            )}
            {step === 3 && (
              <ReviewStep
                service={service}
                doctor={doctor}
                day={day}
                time={time}
                address={clinicAddress}
                confirmed={confirmed}
                onEdit={goToStep}
              />
            )}
          </section>
          <footer className="actions">
            {confirmed ? (
              <button className="primary wide" onClick={reset}>
                Записаться ещё раз
              </button>
            ) : (
              <>
                {step > 0 ? (
                  <button className="back" onClick={back}>
                    <Icon name="back" size={17} /> Назад
                  </button>
                ) : (
                  <span />
                )}
                <button
                  className="primary"
                  disabled={!canContinue}
                  onClick={next}
                >
                  {step === 3 ? 'Подтвердить запись' : 'Продолжить'}
                </button>
              </>
            )}
          </footer>
        </div>
        {!confirmed && (
          <Summary
            service={service}
            doctor={doctor}
            day={day}
            time={time}
            startingPrice={Math.min(...services.map((s) => s.price))}
          />
        )}
      </div>
      <div className="page-footer">© y3rsss</div>
    </main>
  )
}
