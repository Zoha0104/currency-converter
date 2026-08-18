import { useState } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import "./App.css";

function App() {
    const [amount, setAmount] = useState(0);
    const [from, setFrom] = useState("usd");
    const [to, setTo] = useState("inr");
    const [convertedAmount, setConvertedAmount] = useState(0);

    const currencyInfo = useCurrencyInfo(from);
    const options = Object.keys(currencyInfo);

    const swap = () => {
        setFrom(to);
        setTo(from);
        setConvertedAmount(0);
    };

    const convert = () => {
        if (!amount) return;

        setConvertedAmount(amount * currencyInfo[to]);
    };

    return (
        <div
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-10"
            style={{
                backgroundImage:
                    "url(https://media.istockphoto.com/id/1051617040/photo/double-explosure-with-businesss-charts-of-graph-and-rows-of-coins-for-finance-at-night-city.jpg?s=2048x2048&w=is&k=20&c=l6CztVS5hFMXvo5h7oyise-sv3B4zj_3bL9WAmpzcMs=)",
            }}
        >
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Main Card */}
            <div className="relative w-full max-w-lg">

                {/* Heading */}
                <div className="text-center mb-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
                        Currency Converter
                    </h1>

                    <p className="text-white/80 mt-2 text-sm md:text-base">
                        Convert your currency quickly and easily
                    </p>
                </div>

                {/* Converter Card */}
                <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-5 md:p-7">

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                        }}
                    >

                        {/* From */}
                        <InputBox
                            label="From"
                            amount={amount}
                            currencyOptions={options}
                            onCurrencyChange={(currency) =>
                                setFrom(currency)
                            }
                            selectCurrency={from}
                            onAmountChange={(amount) =>
                                setAmount(amount)
                            }
                        />

                        {/* Swap Button */}
                        <div className="relative h-12 flex justify-center items-center">

                            <button
                                type="button"
                                onClick={swap}
                                className="
                                    absolute
                                    z-10
                                    px-6
                                    py-2
                                    rounded-full
                                    bg-blue-600
                                    hover:bg-blue-700
                                    active:scale-95
                                    text-white
                                    font-semibold
                                    shadow-lg
                                    transition-all
                                    duration-200
                                    border-4
                                    border-white
                                "
                            >
                                ⇅ Swap
                            </button>

                        </div>

                        {/* To */}
                        <InputBox
                            label="To"
                            amount={convertedAmount}
                            currencyOptions={options}
                            onCurrencyChange={(currency) =>
                                setTo(currency)
                            }
                            selectCurrency={to}
                        />

                        {/* Convert Button */}
                        <button
                            type="submit"
                            className="
                                mt-6
                                w-full
                                py-3.5
                                rounded-xl
                                bg-gradient-to-r
                                from-blue-600
                                to-indigo-600
                                hover:from-blue-700
                                hover:to-indigo-700
                                text-white
                                font-bold
                                text-lg
                                shadow-lg
                                hover:shadow-xl
                                active:scale-[0.98]
                                transition-all
                                duration-200
                            "
                        >
                            Convert
                        </button>

                    </form>

                    {/* Result */}
                    {convertedAmount > 0 && (
                        <div className="mt-6 p-4 rounded-2xl bg-blue-50 border border-blue-100 text-center">

                            <p className="text-sm text-gray-500">
                                Converted Amount
                            </p>

                            <p className="text-2xl font-bold text-blue-700 mt-1">
                                {convertedAmount.toFixed(2)} {to.toUpperCase()}
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
                                {amount} {from.toUpperCase()}
                            </p>

                        </div>
                    )}

                </div>

                {/* Footer */}
                <p className="text-center text-white/70 text-sm mt-5">
                    Live currency conversion
                </p>

            </div>
        </div>
    );
}

export default App;