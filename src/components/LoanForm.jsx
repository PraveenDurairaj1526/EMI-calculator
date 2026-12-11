import React from 'react'

const LoanForm = ({ loan, handleInputs,inputErrors }) => {
    return (
        <div className='grid gap-4'>
            <div className='grid gap-1.5'>
                <label htmlFor='amount' className='font-medium'>Loan amount</label>
                <input
                    type='number'
                    id='amount'
                    name='amount'
                    value={loan?.amount}
                    placeholder='loan amount..'
                    onChange={handleInputs}
                    className='border border-gray-300 bg-white p-3 rounded-md'
                />
                {inputErrors?.amount && <div className='text-red-600'> {inputErrors?.amount}</div>}
            </div>
            <div className='grid gap-1.5'>
                <label htmlFor='interest' className='font-medium'>Loan interest</label>
                <input
                    type='number'
                    id='interest'
                    name='interest'
                    value={loan?.interest}
                    placeholder='loan interest..'
                    onChange={handleInputs}
                    className='border border-gray-300 bg-white p-2 rounded-md'
                    min={10}
                />
                {inputErrors?.interest && <div className='text-red-600'> {inputErrors?.interest}</div>}
            </div>
            <div className='grid gap-1.5'>
                <label htmlFor='tenure' className='font-medium'>Loan tenure (Year)</label>
                <input
                    type='number'
                    id='tenure'
                    name='tenure'
                    value={loan?.tenure}
                    placeholder='loan tenure..'
                    onChange={handleInputs}
                    className='border border-gray-300 bg-white p-2 rounded-md'
                />
                 {inputErrors?.tenure && <div className='text-red-600'> {inputErrors?.tenure}</div>}
            </div>

        </div>
    )
}

export default LoanForm