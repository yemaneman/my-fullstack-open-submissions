import styled from 'styled-components'
import { Link } from 'react-router-dom'

// Styled navigation bar container
const Navigation = styled.nav`
  background-color: #1976d2;
  padding: 0.75rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
`

// Styled React Router Link (removes underline by default)
const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  font-size: 1rem;

  &:hover {
    text-decoration: underline;
    opacity: 0.9;
  }
`

// Styled Logout Button
const LogoutButton = styled.button`
  background: transparent;
  border: 1px solid white;
  color: white;
  padding: 0.35rem 0.75rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.95rem;
  margin-left: auto;

  &:hover {
    background-color: rgba(255, 255, 255, 0.15);
  }
`
export { Navigation, NavLink, LogoutButton }