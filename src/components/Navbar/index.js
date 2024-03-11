import{ Link, useNavigate } from 'react-router-dom'
import {BiCameraMovie, BiSearchAlt2 } from 'react-icons/bi'
import { useState } from 'react'
import { ethers } from 'ethers';

import './navbar.css'

export const Navbar = ({ account, setAccount }) => {
   
    const connectHandler = async (e) => {

        if (typeof window.ethereum !== "undefined") {
          const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
          const account = ethers.utils.getAddress(accounts[0])
          setAccount(account);
        }
        else{
          console.log("Please install Metamask")
        }
      }
  
    return (
      <nav id="navbar">
        <h2>
          <Link to="/"><BiCameraMovie />MoviesLib</Link>
        </h2>

        {account ? (
        <button
          type="button"
          className='nav-connect'
        >
          {account.slice(0, 6) + '...' + account.slice(38, 42)}
        </button>
      ) : (
        <button
          type="button"
          className='nav-connect'
          onClick={connectHandler}
        >
          Connect
        </button>
      )}
      </nav>
    )
  }