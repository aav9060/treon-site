import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import AutoScroll from 'embla-carousel-auto-scroll'
import './styles/acceptedInsurance.css'

const EmblaCarousel = (props) => {
  const { slides, options } = props

  const [emblaRef] = useEmblaCarousel(options, [
    AutoScroll({ playOnInit: true, stopOnInteraction: false}) // ✅ autoplay enabled
  ])

  return (
    <>
    <div className="insurance-header">
      <div className="insurance-header-text">
    <h1 className="accepted-insurances-title">Accepted Insurances</h1>
    <p className="accepted-insurances-description">We accept a wide range of dental insurance plans to help make your care more accessible. If your plan is not listed here, don’t worry — insurance networks can sometimes be more flexible than they appear. We invite you to contact our friendly, knowledgeable staff, who will be happy to check your benefits, answer your questions, and guide you through the process to ensure you get the most out of your coverage.</p>
        </div>
        <div className="embla">
        <div className="embla__viewport" ref={emblaRef}>
            <div className="embla__container">
            {slides.map((slide, i) => (
                <div className="embla__slide" key={slide.id ?? i}>
                <div className="embla__slide__number">
                    <img className="insurance-image" src={slide.insuranceImage} alt={slide.insuranceName} />
                </div>
                </div>
            ))}
            </div>
        </div>
        </div>
        </div>
    </>
  )
}

export default EmblaCarousel
