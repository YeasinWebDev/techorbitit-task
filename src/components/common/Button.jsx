import React from 'react'

function Button({ button }) {
    return (
        <button className="text-sm w-[130px] h-[45px]  bg-[#b0dd1d] text-black font-medium rounded-full shadow hover:bg-[#a5cd22] transition cursor-pointer hover:scale-105">
            {button}
        </button>
    )
}

export default Button