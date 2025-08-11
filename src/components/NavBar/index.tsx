"use client";

import styled from "styled-components";

const Bar = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 22px;
  border-radius: ${({ theme }) => theme.radius.xl};
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadow};
  backdrop-filter: blur(18px);
`;

const Links = styled.ul`
  display: flex;
  gap: 28px;
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    cursor: pointer;
    transition: opacity 0.15s ease;
  }
  li:first-child {
    font-weight: 700;
    opacity: 0.95;
  }
  li:not(:first-child) {
    font-weight: 500;
    opacity: 0.8;
  }
  li:hover {
    opacity: 1;
  }
`;

const Search = styled.label`
  display: none;
  align-items: center;
  gap: 10px;

  @media (min-width: 768px) {
    display: flex;
  }

  padding: 8px 12px;
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.border};

  input {
    width: 220px;
    background: transparent;
    border: 0;
    outline: 0;
    color: #fff;
    font-size: 14px;

    ::placeholder {
      color: ${({ theme }) => theme.colors.muted};
    }
  }
`;

export function NavBar() {
  return (
    <Bar aria-label="Main">
      <Links role="list">
        <li role="link" tabIndex={0}>Home</li>
        <li role="link" tabIndex={0}>About</li>
        <li role="link" tabIndex={0}>Services</li>
        <li role="link" tabIndex={0}>Contact</li>
      </Links>

      <Search aria-label="Search">
        <input placeholder="Search..." aria-label="Search input" />
        <span aria-hidden>🔍</span>
      </Search>
    </Bar>
  );
}

export default NavBar;
