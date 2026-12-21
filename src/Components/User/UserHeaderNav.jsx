import { useLocation } from 'react-router';
import UserHeaderNavContent from './UserHeaderNavContent';

const UserHeaderNav = () => {
  const { pathname } = useLocation();

  return <UserHeaderNavContent key={pathname} />;
};

export default UserHeaderNav;
