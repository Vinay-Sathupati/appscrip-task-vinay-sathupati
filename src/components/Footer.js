import { useState, useEffect } from "react";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaAngleUp, FaAngleDown } from "react-icons/fa";
import '../App.css'


const contactInfo = {
    phone: "+44 221 133 5360",
    email: "customercare@mettamuse.com"
}

const currency = [
    {
        id: 'currency_01',
        country: 'USD',
        image: '/images_and_logos/USD_img.png'
    }
]

const metaMuseList = [
    {
        id: 'menu_list_01',
        name: 'About Us'
    },
    {
        id: 'menu_list_02',
        name: 'Stories'
    },
    {
        id: 'menu_list_03',
        name: 'Artisans'
    },
    {
        id: 'menu_list_04',
        name: 'Boutiques'
    },
    {
        id: 'menu_list_05',
        name: 'Contact Us'
    },
    {
        id: 'menu_list_06',
        name: 'EU Compliances Docs'
    }
]

const quickLinkList = [
    {
        id: 'quick_link_01',
        name: 'Order & Shipping'
    },
    {
        id: 'quick_link_02',
        name: 'Join/Login as a Seller'
    },
    {
        id: 'quick_link_03',
        name: 'Payment & Pricing'
    },
    {
        id: 'quick_link_04',
        name: 'Return & Refunds'
    },
    {
        id: 'quick_link_05',
        name: 'FAQs'
    },
    {
        id: 'quick_link_06',
        name: 'Privacy Policy'
    },
    {
        id: 'quick_link_07',
        name: 'Terms & Conditions'
    }
]

const Footer = () =>{

    const [openSection, setOpenSection] = useState(null)
    const [isMobile, setIsMobile] = useState(false)
    

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const toggleSection = (section) => {
        if (!isMobile) return; 
        setOpenSection(openSection === section ? null : section);
    };

    return (
        <div>
        <div className='footer-main-container'>
            <div className='footer-top-section'>
                <div className='footer-top-subscribe-section'>
                    <p className='footer-top-uppercase-content'>be the first to know</p>
                    <p className='sign-up-para'>Sign up for updates from mettā muse.</p>
                    <div className='subscribe-input-container'>
                        <input className='email-input-element' type='email' placeholder='Enter your e-mail...' />
                        <button className='subscribe-button'>SUBSCRIBE</button>
                    </div>
                </div>
                <div className='footer-top-contact-section'>
                    <p className='footer-top-uppercase-content'>contact us</p>
                    <div className="footer-contact-details-container">
                        <p className='contact-info-details'>{contactInfo.phone}</p>
                        <p className='contact-info-details'>{contactInfo.email}</p>
                    </div>

                    <p className='footer-top-uppercase-content'>currency</p>
                    <div className='currency-container'>
                        <img width='24px' height='24px' src={currency[0].image} alt={currency[0].country}/>
                        <p className='currency-name'>{currency[0].country}</p>
                    </div>
                    <p className='currency-content'>Transactions will be completed in Euros and a currency reference is available on hover.</p>
                </div>
            </div>
            <hr className='horizontal-line' />
            <div className='footer-bottom-section'>
                <div className='footer-bootom-section-lists'>
                    <div className="meta-menu-unordered-list-heading-container">
                        <p className='meta-menu-unordered-list-heading'>mettā muse</p>
                        <button className="meta-menu-unordered-list-heading-button" onClick={() => toggleSection("metaMuse")}>
                            {openSection === "metaMuse" ? (
                                <FaAngleUp className="meta-menu-unordered-list-heading-button-icon" />
                            ) : (
                                <FaAngleDown className="meta-menu-unordered-list-heading-button-icon" />
                            )}
                        </button>
                    </div>
                    <ul className={`meta-menu-unordered-list ${isMobile ? openSection === "metaMuse"? "show-list": "hide-list": ""}`}>
                        {metaMuseList.map((eachItem)=>(
                        <li key={eachItem.id}>{eachItem.name}</li>
                    ))}       
                    </ul>
                </div>
                <div className='footer-bootom-section-lists'>
                    <div className="meta-menu-unordered-list-heading-container">
                        <p className='footer-top-uppercase-content'>quick links</p>
                        <button className="meta-menu-unordered-list-heading-button" onClick={() => toggleSection("quickLinks")}>
                            {openSection === "quickLinks" ? (
                                    <FaAngleUp className="meta-menu-unordered-list-heading-button-icon" />
                                ) : (
                                    <FaAngleDown className="meta-menu-unordered-list-heading-button-icon" />
                                )}
                        </button>
                    </div>
                    <ul className={`meta-menu-unordered-list ${isMobile ? openSection === "quickLinks"? "show-list": "hide-list": ""}`}>
                        {quickLinkList.map((eachItem)=>(
                        <li key={eachItem.id}>{eachItem.name}</li>
                    ))}       
                    </ul>
                </div>
                <div className='footer-bootom-section-lists'>
                    <div>
                        <p className='footer-top-uppercase-content'>follow us</p>
                        <div className="footer-icon-container">
                            <FaInstagram className="footer-icon"/>
                            <CiLinkedin className="footer-icon" />
                        </div>
                    </div>
                    <div>
                        <p className='meta-menu-unordered-list-heading'>mettā muse <span className='footer-top-uppercase-content'>Accepts</span></p>
                        <div className="payment-images">
                            <img src='images_and_logos/payment_images/Group_136188.png' alt='google pay'/>
                            <img src='images_and_logos/payment_images/Group_136190.png' alt='master card'/>
                            <img src='images_and_logos/payment_images/Group_136192.png' alt='pay pal'/>
                            <img src='images_and_logos/payment_images/Group_136193.png' alt='american express'/>
                            <img src='images_and_logos/payment_images/Group_136194.png' alt='apple pay'/>
                            <img src='images_and_logos/payment_images/Group_136195.png' alt='zeta pay'/>
                        </div>
                    </div>
                </div> 
            </div>

            <p className="rights-details">Copyright © 2023 mettamuse. All rights reserved.</p>

        </div>
        
        </div>
    )
}


export default Footer