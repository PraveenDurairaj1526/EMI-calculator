import React, { useMemo, useState } from 'react'
import LoanForm from './LoanForm'
import LoanResult from './LoanResult'

const CalculatorContainer = () => {
    const [loan, setLoan] = useState({
        amount: 10000,
        interest: 10,
        tenure: 1,
        inputErrors: {}
    })

    const [inputErrors, setInputErrors] = useState({})

    const validateLoan = (data) => {
        const errors = {}

        if (!data.amount || Number(data.amount) <= 0) {
            errors.amount = "Amount must be greater than 0"
        }

        if (!data.tenure || Number(data.tenure) <= 0) {
            errors.tenure = "Tenure must be greater than 0"
        }

        if (data.interest === '' || Number(data.interest) < 0) {
            errors.interest = "Interest cannot be negative"
        }

        return errors
    }
    const handleInputs = (e) => {
        const { name, value } = e.target

        const updatedLoan = {
            ...loan,
            [name]: value
        }

        setLoan(updatedLoan)

        const errors = validateLoan(updatedLoan)

        setInputErrors(errors)
    }
    const calculateInfo = () => {
        const { amount, interest, tenure } = loan

        const principal = Number(amount)
        const rate = Number(interest)
        const months = Number(tenure) * 12

        const totalAmount = principal + (principal * rate * Number(tenure)) / 100
        const monthlyEMI = totalAmount / months

        return {
            principalAmount: principal,
            totalAmount,
            monthlyEMI: monthlyEMI.toFixed(2),
            totalMonth: months
        }
    }
    const loanInformation = useMemo(calculateInfo, [loan])



    return (
        <div className='grid items-start grid-cols-1 md:grid-cols-2 bg-gray-100 p-5 gap-4 rounded-md wrap-break-word'>
            <LoanForm inputErrors={inputErrors} loan={loan} handleInputs={handleInputs} />
            <LoanResult loanInformation={loanInformation} inputErrors={inputErrors} />
        </div>
    )
}

export default CalculatorContainer