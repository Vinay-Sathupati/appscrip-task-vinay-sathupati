import { CiSearch, CiHeart } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { IoPersonOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";

import '../App.css'


const navMenu = [
    {
        id:'Menu_01',
        name: 'shop'
    },
    {
        id:'Menu_02',
        name: 'skills'
    },
    {
        id:'Menu_03',
        name: 'stories'
    },
    {
        id:'Menu_04',
        name: 'about'
    },
    {
        id:'Menu_05',
        name: 'contact us'
    }
]

const Headers = () => (
    <>
        <div className="header-top-span">
            <p className="banner">Lorem ipsum dolor</p>
            <p className="banner">Lorem ipsum dolor</p>
            <p className="banner">Lorem ipsum dolor</p>
        </div>
        <nav className="header-nav-container">
            
            <div className='header-top-section'>
                <div className="hamburger-company-logo-container">
                    <button className="hamburger-button">
                        <GiHamburgerMenu className="header-icon hamburger-icon" />
                    </button>
                    <img src='/images_and_logos/Logo.png' alt='company logo' className='header-company-logo' />
                </div>
                <p className="header-company-name">LOGO</p>
                <div className='header-icons-container'>
                    <CiSearch className="header-icon" />
                    <CiHeart className="header-icon" />
                    <HiOutlineShoppingBag className="header-icon" />
                    <IoPersonOutline id="user-profile" className="header-icon" />
                    <select className="select-language">
                        <option>ENG</option>
                    </select>
                </div>
            </div>
            <div className="header-bottom-section">
                <ul className="nav-menu-unordered-list">
                    {navMenu.map(eachItem=>(
                        <li key={eachItem.id} id={eachItem.id} className="nav-menu-names">{eachItem.name.toUpperCase()}</li>
                    ))}
                </ul>
            </div>
            <div className="mobile-view-nav-menu">
                <button className="mobile-view-buttons">Home</button>
                <button className="mobile-view-buttons">Shop</button>
            </div>
        </nav>
        <div className="page-description-head-section">
            <h1 className="page-heading">discover our products</h1>
            <p className="page-description-content">Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.</p>
        </div>
    </>
)


export default Headers