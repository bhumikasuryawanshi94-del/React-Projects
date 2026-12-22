import React from 'react'
import { useState, useEffect} from 'react'
 
function ClockQuote() {

const [time, setTime] = useState(new Date())

const [quote, setQuote] = useState("Believe in yourself!")

const quotes = [
  "Believe in yourself!",
  "Never give up!",
  "Work hard and stay focused.",
  "Every day is a new opportunity.",
  "Success comes with patience."
]


useEffect(() => {

    const timer = setInterval(() => {
        setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
}, [])


useEffect(() => {

  const quoteTimer = setInterval(() => {

    const randomIndex = Math.floor(Math.random() * quotes.length)

    setQuote(quotes[randomIndex])

  }, 5000)

  return () => clearInterval(quoteTimer)

}, [])



return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">

    <h1 className="text-3xl font-bold text-blue-600 mb-8">
      Live Clock & Quote Generator
    </h1>

    <div className="bg-white p-8 rounded-xl shadow-lg text-center w-full max-w-md">

      <h2 className="text-xl font-semibold text-gray-700 mb-3">
        Current Time
      </h2>

      <h1 className="text-4xl font-bold text-blue-600 mb-8">
        {time.toLocaleTimeString()}
      </h1>

      <h2 className="text-xl font-semibold text-gray-700 mb-3">
        Motivational Quote
      </h2>

      <p className="text-lg text-green-600 font-medium">
        {quote}
      </p>

    </div>

  </div>
)

}

export default ClockQuote
