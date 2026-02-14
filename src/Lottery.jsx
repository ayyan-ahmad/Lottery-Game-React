import { useState } from 'react'

import { generateTicket,sum } from './helper'
import Ticket from './Ticket';
import './Lottery.css'   




export default function Lottery({n,winningSum}) {
    let [ticket, setTicket]=useState(generateTicket(n)) ;
    let isWinning=sum(ticket)==winningSum;

    let buyTicket=()=>{
        setTicket(generateTicket(n)); //means that we are calling the generateTicket function and passing 3 as an argument, which will generate a new ticket with 3 random numbers. The setTicket function is then called with the new ticket as an argument, which will update the state of the ticket and cause the component to re-render with the new ticket.

    }


    return (
    <div>
        <h1 className='lottery'>Lottery Game</h1>
      <Ticket ticket={ticket}/>
        <buton onClick={buyTicket}>Buy New Ticket</buton>
        
        <h3 className='result'>{isWinning && "congratulations, u won"}</h3>
 
    </div>
    )
}