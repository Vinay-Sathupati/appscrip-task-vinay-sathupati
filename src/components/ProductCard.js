import { useState} from 'react'
import { CiHeart } from "react-icons/ci";
import { FaAngleLeft, FaAngleRight, FaHeart } from "react-icons/fa";

import '../App.css'

import Filters from './Filters'

const sortByList = [
    {
        id: 'sort_01',
        name: 'recommended'
    },
    {
        id: 'sort_02',
        name: 'newest first'
    },
    {
        id: 'sort_03',
        name: 'popular'
    },
    {
        id: 'sort_04',
        name: 'price: high to low'
    },
    {
        id: 'sort_05',
        name: 'price: low to high'
    }
]

const ProductCard = (props) =>{
    const {products} = props

    const [selected, setSelected] = useState(sortByList[0])
    const [showFilter, setShowFilter] = useState(false)
    const [likedProducts, setLikedProducts] = useState([])

    const toggleLike = (productId) => {
        setLikedProducts((prevLiked) =>
        prevLiked.includes(productId)
            ? prevLiked.filter((id) => id !== productId) // unlike
            : [...prevLiked, productId] // like
        );
    };

    const onChangeSort = event =>{
        const newValue = sortByList.find(item => item.id === event.target.value)
        setSelected(newValue)
    }

    return (
        <>
            <div className="filter-top-section">
                <div className="count-button-container">
                    <p className="items-count">{products.length}{" items"}</p>
                    <button className="hide-show-filter-button" onClick={()=>{setShowFilter(prev => !prev)}}>
                       {showFilter ?  
                            (
                                <>
                                <FaAngleLeft />
                                <p>hide filter</p>
                                </> 
                            ) : (
                                <>
                                <FaAngleRight />
                                <p>show filter</p>
                                </>
                            )
                        }
                    </button>
                    
                </div>
                <button className="filter-button-mobile-only-view" onClick={()=>{setShowFilter(prev => !prev)}}>filter</button>
                <select value={selected.id} className="sort-by-element" onChange={onChangeSort}>
                    {sortByList.map(eachOption=>(
                        <option key={eachOption.id} value={eachOption.id}>{eachOption.name}</option>
                    ))}
                </select>
            </div>
            <div className="filters-and-products-list-container">
                <div className={`filters-sidebar ${showFilter ? 'show-sidebar' : 'hide-sidebar'}`}>
                    <Filters setShowFilter={setShowFilter}/>
                </div>
                <ul className="products-main-grid-container">
                    {products.map((eachProduct)=>{
                        const isLiked = likedProducts.includes(eachProduct.id)
                        return (
                        <li key={eachProduct.id} className="products-grid-container">
                            <img className="product-image " src={eachProduct.image} alt={eachProduct.title} />
                            <div className="product-details-container">
                                <p className="product-title">{eachProduct.title}</p>
                                <div className="product-pricing-like-icon">
                                    <p className="product-details"><a className="sign-in-link" href="#user-profile">Sign in</a> or Create an account to see pricing</p>
                                    {isLiked ? (
                                        <FaHeart
                                            className="like-icon liked"
                                            onClick={() => toggleLike(eachProduct.id)}
                                        />
                                        ) : (
                                        <CiHeart
                                            className="like-icon"
                                            onClick={() => toggleLike(eachProduct.id)}
                                        />
                                    )}
                                </div>
                            </div>
                        </li>
                    )})}
                </ul>
            </div>
            
        </>
    )
}

export default ProductCard