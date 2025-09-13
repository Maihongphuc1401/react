import React from 'react'
import FilterByBrand from './FilterByBrand';
import FilterByName from './FilterByNames';
import FilterByPrice from './FilterByPrice';

export default function FilterBox() {
    return (
        <div className="flex flex-col md:flex-row mx-4 gap-4">
            <FilterByBrand />
            <FilterByName />
            <FilterByPrice />
        </div>
    )
}
