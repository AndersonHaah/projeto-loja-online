import React, { useState } from "react";
import { Link } from "react-router-dom";
import './Header.css'
import Images from '../../assets/imgs/Images'

export default props =>
    <div className="header">
        <div className="logo-name">
            <p> AH <br /> STORE</p>
        </div>
        <div className="form">
            <input id="search-category" type="text" placeholder="Feminino..."/>
            <label htmlFor="search-category" className="icon-search"> <img src={Images.Lupa} alt="Icon pesquisar" /></label>
        </div>
    </div>