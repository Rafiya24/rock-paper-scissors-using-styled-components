import styled from 'styled-components'

export const Container = styled.div`
height:100vh;
background-color:#223a5f;
padding:40px;
display:flex;
flex-direction:column;
justify-content:space-between;
align-items:center;
`
export const TopContainer = styled.div`
height:22vh;
width:60vw;
background-color:transperant;
padding:7px;
border:2px solid  #ffffff;
border-radius:10px;
display:flex;
justify-content:space-between;
align-items:center;
`
export const Para = styled.p`
font-size:20px;
font-family:Roboto;
color:${props => (props.score ? '#223a5f' : '#ffffff')};;
`
export const ScoreContainer = styled.div`
height:100px;
width:100px;
background-color:#ffffff;
border:none;
border-radius:5px;
display:flex;
flex-direction:column;
justify-content:space-between;
align-items:center;

`
export const Heading = styled.h1`
color:${props => (props.title ? '#ffffff' : '#223a5f')};
font-size:${props => (props.title ? '30px' : '17px')};
font-family:Roboto;
`
export const Span = styled.span`
font-size:30px;
font-famit:Robto;
color:#223a5f;
`
export const UnorderedList = styled.div`
list-style-type:none;
width:50vw;
display:flex;
justify-content:space-between;
align-items:center;
`
export const Button = styled.button`
display:flex;
justify-content:center;
align-items:center;
height:160px;
width:160px;
border-radius:100px;
border:none;
padding-top:10px;
background-color:transparent;
`
export const Image = styled.img`
height:170px;
width:170px;
`
export const ResultContainer = styled.div`
height:${props => (props.sub ? '190px' : 'null')};
width:${props => (props.sub ? '190px' : 'null')};
display:flex;
flex-direction:${props => (props.sub ? 'column' : 'row')};
justify-content:space-between;
aligne-items:center;
margin:${props => (props.sub ? '5px' : 'null')};
`
export const CustumButton = styled.button`
height:30px;
width:130px;
padding:4px;
border:none;
bacground-color: #ffffff;
color:#223a5f;
font-size:15px;
font-family:Roboto;
border-radius:4px;
`
export const PopupContainer = styled.div`
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
height:250px;
width:250px;
background-color:#ffffff;
border:none;
borer-radius:7px;
`
