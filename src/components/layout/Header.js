'use client'

import styled from 'styled-components';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const PRIMARY_BLUE = '#2563EB';

const HeaderWrapper = styled.header`
  position: relative;
  background: #fff;
  border-bottom: 0.5px solid #e5e7eb;
  padding: 32px 48px; /* top/bottom 32px, left/right 48px */
  font-family: var(--font-geist-sans), system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
`;

const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between; /* space evenly between left and right; nav is absolutely centered */
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: 800; /* bold, geometric look */
  letter-spacing: -0.02em;
  color: #111827;
`;

const Nav = styled.nav`
  position: absolute; /* ensures true visual centering */
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 16px; /* gap between individual nav items */
`;

const NavLink = styled(Link)`
  padding: 10px 32px; /* y:10px x:32px */
  font-size: 16px;
  font-weight: 500; /* medium */
  color: #64748b;
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;

  ${(props) => props.$active && `
    color: ${PRIMARY_BLUE};
    font-weight: 700; /* bold when active */
    border-bottom-color: ${PRIMARY_BLUE};
  `}

  &:hover {
    color: ${PRIMARY_BLUE};
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 16px; /* space between bell and profile */
`;

const BellButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: #64748b;
  cursor: pointer;
`;

const Profile = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const Name = styled.span`
  font-size: 14px;
  font-weight: 600; /* semibold */
  color: #111827;
  line-height: 1.2;
`;

const Email = styled.span`
  font-size: 12px;
  font-weight: 300; /* light */
  color: #6b7280;
  line-height: 1.2;
`;

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/my-forms', label: 'My Forms' },
  { href: '/promise-tracker', label: 'Promise Tracker' },
  { href: '/insights', label: 'Insights' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <HeaderWrapper>
      <Inner>
        <Logo>InIQ</Logo>

        <Nav>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (pathname === '/' && item.href === '/dashboard');
            return (
              <NavLink key={item.href} href={item.href} $active={isActive}>
                {item.label}
              </NavLink>
            );
          })}
        </Nav>

        <Right>
          <BellButton aria-label="Notifications">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8a6 6 0 0 1 12 0c0 5 2 7 3 8H3c1-1 3-3 3-8Z" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </BellButton>

          <Profile>
            <Avatar src="/Belloelrufai.png" alt="Bello Elrufai" />
            <UserInfo>
              <Name>Bello Elrufai</Name>
              <Email>belloelrufai@gmail.com</Email>
            </UserInfo>
          </Profile>
        </Right>
      </Inner>
    </HeaderWrapper>
  );
}
