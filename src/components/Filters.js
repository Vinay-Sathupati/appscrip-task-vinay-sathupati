import { useState } from "react";
import { IoMdArrowBack } from "react-icons/io";
import { FaAngleUp, FaAngleDown } from "react-icons/fa";

const filterCategories = [
  {
    id: 'idealFor',
    title: 'Ideal For',
    options: [
      { id: 'ideal_for_01', name: 'Men' },
      { id: 'ideal_for_02', name: 'Women' },
      { id: 'ideal_for_03', name: 'Kids' }
    ]
  },
  {
    id: 'occasion',
    title: 'Occasion',
    options: [
      { id: 'occasion_01', name: 'Casual' },
      { id: 'occasion_02', name: 'Formal' },
      { id: 'occasion_03', name: 'Festive' }
    ]
  },
  {
    id: 'work',
    title: 'Work',
    options: [
      { id: 'work_01', name: 'Handcrafted' },
      { id: 'work_02', name: 'Machine-Made' },
      { id: 'work_03', name: 'Embroidered' }
    ]
  },
  {
    id: 'fabric',
    title: 'Fabric',
    options: [
      { id: 'fabric_01', name: 'Cotton' },
      { id: 'fabric_02', name: 'Linen' },
      { id: 'fabric_03', name: 'Organic Blend' }
    ]
  },
  {
    id: 'segment',
    title: 'Segment',
    options: [
      { id: 'segment_01', name: 'Casual Wear' },
      { id: 'segment_02', name: 'Occasion Wear' },
      { id: 'segment_03', name: 'Street Style' }
    ]
  },
  {
    id: 'suitableFor',
    title: 'Suitable For',
    options: [
      { id: 'suitable_for_01', name: 'Summer' },
      { id: 'suitable_for_02', name: 'Winter' },
      { id: 'suitable_for_03', name: 'All Seasons' }
    ]
  },
  {
    id: 'rawMaterials',
    title: 'Raw Materials',
    options: [
      { id: 'raw_material_01', name: 'Recycled Polyester' },
      { id: 'raw_material_02', name: 'Bamboo Fiber' },
      { id: 'raw_material_03', name: 'Rice Husk Trim' }
    ]
  },
  {
    id: 'pattern',
    title: 'Pattern',
    options: [
      { id: 'pattern_01', name: 'Solid' },
      { id: 'pattern_02', name: 'Graphic Print' },
      { id: 'pattern_03', name: 'Textured' }
    ]
  }
];

const Filters = (props) =>{
  const {setShowFilter} = props
  const [openCategory, setOpenCategory] = useState(null)

  const toggleCategory = id =>{
    setOpenCategory(openCategory===id ? null: id)
  }


    return (
        <div className="side-bar-filters-main-container">
            <button className="back-button-mobile-view-only" onClick={() => setShowFilter(false)}><IoMdArrowBack className="back-icon" /></button>
            <div className="customize-option">
                <input className="input-checkbox-element" id="cutomize" type="checkbox" />
                <label className="label-checkbox-element" htmlFor="cutomize">customizable</label>
            </div>

            <hr className="horizontal-line" />

            {filterCategories.map((category) => {
              
              const isOpen = openCategory=== category.id

              return (
                <div key={category.id}>
                    <button className="filters-main-heading-button" onClick={()=>{toggleCategory(category.id)}}>
                        {category.title}
                        {isOpen? <FaAngleUp /> : <FaAngleDown />}
                    </button>
                    
                    <p className="filter-text-display">All</p>

                    <div className= {`options-display ${isOpen? 'open': 'closed'}`}>
                        <button className="unselect-button">Unselect all</button>
                        <ul className="filters-list-unordered">
                            {category.options.map(eachitem=>(
                                <li key={eachitem.id} className="filters-list-item">
                                    <input className="input-checkbox-element" id={eachitem.id} type="checkbox" />
                                    <label className="label-checkbox-element filter-text-display" htmlFor={eachitem.id}>{eachitem.name}</label>
                                </li>
                            ))}
                        </ul>`
                    </div>
                    <hr className="horizontal-line" />
                </div>
              )}
            )}
        </div>
    )
}

export default Filters