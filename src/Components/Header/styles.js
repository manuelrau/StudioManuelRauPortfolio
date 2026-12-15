import styled from "styled-components";

export const Header = styled.header.attrs(() => ({
    className: 'header',
}))`
    position: fixed;
    left: 50%;
    transform: translateX(-50%) translateY(0);
    bottom: 24px;
    border-radius: 4px;
    z-index: 1000;
    width: 50vw;
    background-color: oklab(0.96 0 0 / 0.4);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px); // für Safari
    transition: transform 0.3s ease;

    &.orange {
        background-color: oklab(0.96 0 0 / 0.7);
        backdrop-filter: blur(24px); /* Überschreibe, wenn die Klasse "orange" vorhanden ist */
    }

    @media (max-width: 1440px) {
        width: 70vw;
    }

    @media (max-width: 1024px) {
        width: 70vw;
    }

    @media (max-width: 768px){
        width: 90vw;

        &.hidden {
            transform: translateX(-50%) translateY(150%);
        }
    }

    @media (max-width: 480px) {
        bottom: 10px;
        width: 90%;
        margin-right: 10px;

    }
 `


export const Wrapper = styled.div `

    .LinkNameHeader {
        color: black;
        font-family: IBM Plex Mono, monospace;
        padding: 5px 0 5px 0;
    }
    .LinkNameHeader.visited {
        text-decoration-line: underline;
        text-decoration-skip-ink: auto;
        text-decoration-thickness: 17.5%; /* 3.5px */
        text-underline-offset: 25%; /* 5px */
        text-underline-position: from-font;
        text-transform: uppercase;
    }
    
    width: 100%; 
    height: 100%;
    gap: 174px; 
    display: inline-flex;
    justify-content: space-between;
    align-items: center;
    text-transform: uppercase;
    
    @media (max-width: 1024px) {
        align-items: center;
        gap: 10px;

        .LinkNameHeader{
           font-size: 0.95rem ;

        }
    }

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        gap: 10px;
        transition: all 1s ease-in-out;
        
        .LinkNameHeader {
     
            font-size: 8rem;
        }
    }
    @media (max-width: 480px) {
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding-top: 5px;
        padding-bottom: 5px;
        
        .LinkNameHeader {
            font-size: 4rem;
        }
    }
`

export const HeaderLogo = styled.img`
    margin-left: 10px;
    background-attachment: fixed;
    background-size: cover;
    height: 20px;
    /*height: ${props => props.calculatedHeight};*/
    max-width: 100%;
    object-fit: cover;
    width: auto;
    border-radius: 2px;
    padding: 5px;
    outline: 2px solid transparent; /* Start ohne sichtbare Outline */
    //transition: outline-color 0.5s ease, transform 0.3s ease; // Animation

    &:hover {
        
        transition:  background-color 0.5s ease, transform 0.3s ease;
        background-color: rgba(251, 251, 251, 0.33) ;
        outline-color:rgba(251, 251, 251, 0.33);
    }



    @media (max-width: 1024px) {
        height: 16px;
        /*height: ${props => props.calculatedHeight };*/
    }

    @media (max-width: 768px) {
        height: 18px;;
        padding: 6px 6px 6px 6px;
        transition: height .5s ease-out;
    }
    @media (max-width: 480px) {
        height: 16px;
        justify-content: space-between;
        padding: 5px 5px 5px 5px;
    }
`
export const Burger = styled.img`
    grid-area: 1 / 1;
    height: 3.6vh;
    width: auto;
    padding: 10px;
    margin-right: 10px;
    opacity: ${({ isOpen }) => (isOpen ? '0' : '1')};
    transform: ${({ isOpen }) => (isOpen ? 'rotate(45deg) scale(0.7)' : 'rotate(0deg) scale(1)')};
    transition: opacity 0.3s ease, transform 0.3s ease;
    pointer-events: ${({ isOpen }) => (isOpen ? 'none' : 'auto')};

    @media (max-width: 768px) {
        height: 4vh;
        padding: 5px;
    }
    @media (max-width: 480px) {
        height: 3.6vh;
    }
`

export const Close = styled.img`
    grid-area: 1 / 1;
    background: #0000000a;
    border-radius: 50%;
    padding: 15px 10px;
    margin-right: 10px;
    height: 3.6vh;
    width: auto;
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    transform: ${({ isOpen }) => (isOpen ? 'rotate(0deg) scale(1)' : 'rotate(-45deg) scale(0.7)')};
    transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s ease;
    pointer-events: ${({ isOpen }) => (isOpen ? 'auto' : 'none')};

    @media (max-width: 768px) {
        height: 4vh;
        padding: 5px;
    }
    @media (max-width: 480px) {
        height: 3.6vh;
    }
`

export const Hamburger = styled.div`
    display: none;
    cursor: pointer;
    z-index: 20;

    @media (max-width: 768px) {
        display: grid;
        place-items: center;
    }
`

export const HamburgerIcon = styled.svg`
    height: 3.6vh;
    width: auto;

    @media (max-width: 768px) {
        height: 4vh;
        padding:10px 20px;
    }
    @media (max-width: 480px) {
        height: 3.6vh;
        padding:0 20px;
    }
`
export const MenuDesktop = styled.div`
  display: flex;
  gap: 70px;
  padding: 0 30px 0 0;

  a {
    color: black;
    text-decoration: none;
    font-size: 1rem;
    text-transform: uppercase;
  }
    @media (max-width: 1024px){
        gap: 30px;
    }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const Menu = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 60px;
    
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    max-height: 100dvh; /* statt 100% */
    min-height: 100vh; /* als Fallback */
    background: var(--color-Background-Menu);
    z-index: 999;
    transition: transform 0.4s ease;
    transform: ${({ isOpen }) => (isOpen ? 'translateX(0)' : 'translateX(100%)')};
  a {
    color: var(--color-text-link);
    font-size: 2.25rem;
    transition: transform 0.4s ease;  
    text-decoration: none;
    text-transform: uppercase;
  }

  @media (min-width: 769px) {
    display: none;
  }
`;

export const ContactRow = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    padding-top: 20px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    gap: 16px;

    a.LinkNameHeader {
        font-size: 16px;
    }
`;

export const Navigation = styled.nav.attrs(() => ({

}))`
    padding: 10px 0;
    width: 100%;
    height: 40px;
    transition: height 0.3s ease, padding 0.3s ease;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    
    @media (max-width: 480px) {
        height: 30px;
        
    }

`

export const Button = styled.button`
    border: none;
    color: ${({ $mobile }) => ($mobile ? 'var(--color-text-link)' : '#000')};
    font-size: 0.9rem;
    background: rgba(251, 251, 251, 0.25);
    padding: 5px 10px;
    border-radius: 5px;
    outline: 2px solid transparent; /* Start ohne sichtbare Outline */
    transition: outline-color 0.5s ease;
    cursor: pointer; /* Hand-Cursor aktivieren */
    
    &:hover {

        outline-color:rgba(251, 251, 251, 0.33);
    }
    
`
