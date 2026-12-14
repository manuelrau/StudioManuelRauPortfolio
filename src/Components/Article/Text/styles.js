import styled from "styled-components";

export const Wrapper = styled.div.attrs(() => ({
    className: "text-lg",
}))`
    width: 75%;

    margin-left: auto;
    margin-right: 50px;
    padding: 50px 0 50px 0;

    @media (max-width: 1024px) {
        width: 100%;
    }

    @media (max-width: 480px) {
        padding:  0;
        flex-direction: column;
    }
`

export const StyleLink = styled.div`
    display: flex;
    flex-direction: row;
    width: 20vw;
    
    @media (max-width: 768px) {
        width: auto;
    }
`

export const TextStyle = styled.div.attrs(() => ({
    className: "text-2xl",
}))`
    overflow-wrap: break-word;
    word-break: break-word;
    min-width: 0;

    @media (max-width: 1024px) {
        font-size: 1rem;
    }

    @media (max-width: 480px) {

    }
`
export const LinkWrapper = styled.div` 
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 50px 0 50px 0;
    max-width: 25%;
    align-items: flex-start;
    overflow-wrap: break-word;

    @media (max-width: 768px) {
        padding: 0;
        max-width: 50%;
        margin-bottom: 10px;
    }
    
    @media (max-width: 480px) {
        max-width: 90%;
        margin-bottom: 10px;
    }
`
export const Tag = styled.a.attrs(()=> ({
    className: 'link-base-small',
}))`
`

export const SVGStyling = styled.img`
    width: 16px;
    padding-right: 4px;
    
`

export const TextWrapper = styled.span`
    display: flex;
    align-items: baseline;

    @media (max-width: 1024px) {
        padding: 0 10px;
        flex-direction: column;
    }
`

export const InfoText = styled.div`
    display: flex;
    flex-direction: column;
    min-width: 20%;
    padding: 50px 0 50px 0;

    @media (max-width: 768px) {
        padding: 0 10px 0 10px;
    }
`

export const TagsHeadline = styled.h4.attrs(() => ({
    className:"headline-h4"
}))`
    margin-top: 10px;
    margin-bottom: 5px;
    text-decoration: underline;
    
`
export const Tags = styled.p.attrs(() => ({
    className: 'tags',
}))`
 margin: 0 0 5px 0;
`


export const Wrapp = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;

    @media (max-width: 768px) {
        display: block;
    }
    
    @media (max-width: 480px) {
        padding: 40px 0 60px 0; 
    }
`