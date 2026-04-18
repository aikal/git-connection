import styled from 'styled-components';

const NavBarContainer = styled.div`
  background-color: #F7F7FA;
`;

const NavBarTop = styled.div`
  background-color: transparent;
  padding: 10px 20px;
  display: flex;
  justify-content: flex-end;
`;

const NavBarLinks = styled.ul`
  list-style-type: none;
  display: flex;
  gap: 20px;
  margin: 0;
  padding: 0;
`;

const NavBarLink = styled.li`
  a {
    text-decoration: none;
    color: #000;
    font-weight: 500;
  }
`;

const NavBarBottom = styled.div`
  background-color: #FFFFFF;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BrandLogo = styled.div`
  img {
    height: 40px;
  }
`;

const BrandName = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #000;
`;

export {NavBarTop, NavBarBottom, NavBarLink, NavBarContainer, NavBarLinks, BrandLogo, BrandName}