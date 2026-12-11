import React from 'react'

const LoanResult = ({ loanInformation, inputErrors }) => {
    const { totalAmount, monthlyEMI, principalAmount, totalMonth } = loanInformation

    if (Object.keys(inputErrors).length > 0) {
        return (
            <div className="bg-white p-5 text-red-600 rounded-xl shadow-md border border-gray-100 space-y-5 flex justify-center items-center">
            Enter Valid information
            </div>
        )
    }
    return (

        <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100 space-y-5">

            <h2 className="text-lg font-bold text-gray-800">
                Loan Summary
            </h2>


            <div className="bg-[#1C447D] p-5 rounded-xl">
                <p className="text-sm font-medium text-gray-50">
                    Monthly EMI
                </p>

                <h3 className="text-3xl font-bold text-white mt-2">
                    ₹{monthlyEMI}
                </h3>

                <p className="text-xs text-white mt-2">
                    For {totalMonth} monthly payments
                </p>
            </div>

            <div className="space-y-4">

                <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                        Principal Amount
                    </span>
                    <span className="font-semibold text-gray-800">
                        ₹{principalAmount}
                    </span>
                </div>

                <div className="border-t border-gray-100" />

                <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                        Total Interest
                    </span>
                    <span className="font-semibold text-gray-800">
                        ₹{(totalAmount - principalAmount).toFixed(2)}
                    </span>
                </div>

                <div className="border-t border-gray-100" />

                <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                        Total Amount
                    </span>
                    <span className="font-bold text-gray-900">
                        ₹{totalAmount}
                    </span>
                </div>

            </div>
        </div>

    )
}

export default LoanResult