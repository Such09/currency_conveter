import { useState } from 'react'
import { currencyCodes } from './Countries';
import { UseFetch } from './UseFetch';

const Card = () => {
    let [fromCurrency, setFromCurrency] = useState("USD");
    let [toCurrency, setToCurrency] = useState("INR");
    const [inputAmount, setInputAmount] = useState(1);
    const [convertAmount, setConvertAmount] = useState(0);

    // Countrie code : upperCase to lowerCase
    fromCurrency = fromCurrency.toLowerCase()
    toCurrency = toCurrency.toLowerCase()

    // Create custom hook and access data from ( UseFetch.js )
    const data = UseFetch(`https://latest.currency-api.pages.dev/v1/currencies/${fromCurrency}.json`)

    // Add event on button: to calcute the currency rate
    function getRusult() {
        let rate = data[fromCurrency][toCurrency]
        let ans = rate * inputAmount
        setConvertAmount(ans)
    }

    return (
        // main Container
        <div className='h-screen w-screen flex justify-center items-center  bg-cover bg-center'
            style={{ backgroundImage: `url('https://img.freepik.com/free-vector/digital-money-transfer-technology-background_1017-17454.jpg?semt=ais_hybrid&w=740&q=80')` }}>

            <div className='h-[55vh] w-[85vh] py-5 px-7 gap-5 border-white border flex flex-col justify-center items-center rounded-xl bg-gray-500/55'>

                {/*  From container --( First box ) */}
                <div className='h-72 w-full flex flex-col justify-center items-center'>
                    <div className='h-32 w-full px-4 flex justify-between items-center rounded-xl bg-white/90 shrink-0'>

                        {/* From input box */}
                        <div className='flex flex-col gap-2'>
                            <label className='font-medium text-gray-500'>From</label>
                            <input
                                type='number'
                                defaultValue={1}
                                onChange={(e) => setInputAmount(e.target.value)}
                                className='h-14 w-96 px-4 outline-none font-medium text-gray-500 border-2 border-gray-400 rounded-xl' />

                        </div>

                        {/* From dropdwon */}
                        <div className='flex flex-col justify-center items-center gap-1.5'>
                            <h1 className='font-medium text-gray-500'>Currency Type</h1>
                            <div className='h-14 w-24 border-2 border-gray-400 rounded-2xl flex justify-center items-center gap-1.5'>
                                <select
                                    name="contries"
                                    defaultValue={'USD'}
                                    onChange={(e) => setFromCurrency(e.target.value)}
                                    className='outline-none'>
                                    {currencyCodes.map((currency, idx) => (
                                        <option key={idx}>
                                            {currency}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Switch button */}
                    <button
                    // onClick={switchCurr}
                    className='h-12 w-28 text-white font-medium bg-blue-600 border-none rounded-lg shrink-0'>
                        SWITCH
                    </button>

                    {/* To Container --( Second box )  */}
                    <div className='h-32 w-full px-4 flex justify-between items-center rounded-xl bg-white/90 shrink-0'>

                        {/* Result box */}
                        <div className='flex flex-col gap-2'>
                            <label className='font-medium text-gray-500'>To</label>

                            <div className='h-14 w-96 border-2 px-3 text-gray-500 font-medium border-gray-400 rounded-xl flex items-center'>
                                {convertAmount}
                            </div>

                        </div>

                        {/* To Dropdown */}
                        <div className='flex flex-col justify-center items-center gap-1.5'>
                            <h1 className='font-medium text-gray-500'>Currency Type</h1>
                            <div className='h-14 w-24 border-2 border-gray-400 rounded-2xl flex justify-center items-center gap-1.5'>
                                <select
                                    name="contries"
                                    defaultValue={'INR'}
                                    onChange={(e) => setToCurrency(e.target.value)}
                                    className='outline-none'>

                                    {
                                        currencyCodes.map((currency, idx) => (
                                            <option key={idx}>
                                                {currency}
                                            </option>
                                        ))
                                    }
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Button to Calculate result */}
                <button
                    onClick={getRusult}
                    className='h-16 w-full py-3 px-4 bg-blue-700 text-xl text-white font-medium border-none rounded-lg active:scale-95'>
                    Convert
                </button>

            </div>
        </div>
    )
}

export default Card
