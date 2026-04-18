// src/components/NavBar.tsx

import React from 'react';
// import './Navbar.styled'; // We'll create this file next
import { NavBarLinks, NavBarTop, NavBarLink, NavBarBottom, NavBarContainer, BrandLogo, BrandName } from './Navbar.styled';

const NavBar: React.FC = () => {
  return (
    <NavBarContainer>
      <NavBarTop>
        <nav>
          <NavBarLinks>
            <NavBarLink><a href="#guide">Guide</a></NavBarLink>
            <NavBarLink><a href="#people">People</a></NavBarLink>
            <NavBarLink><a href="#subscription">Subscription</a></NavBarLink>
            <NavBarLink><a href="#welcome">Welcome, User</a></NavBarLink>
            <NavBarLink><a href="#other-brands">Other Brands</a></NavBarLink>
          </NavBarLinks>
        </nav>
        </NavBarTop>
      <NavBarBottom>
        <BrandLogo>
          <img src="/path-to-your-logo.png" alt="Brand Logo" />
        </BrandLogo>
        <BrandName className="brand-name">Arjun</BrandName>
      </NavBarBottom>
    </NavBarContainer>
  );
};

export default NavBar;
