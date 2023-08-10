import React from 'react';

const List = () => {
    return (
        <div>
            <div className="flex justify-between items-center border-b-2 pb-4">
                <div className="">
                    <h5 className="font-semibold text-xl dark:text-white-light">Products</h5>
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                    <svg className="w-[16px] h-[16px] text-white " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16" />
                    </svg>
                    &nbsp; Add Product
                </button>
            </div>
        </div>
    );
};

export default List;
