import { Burger, Container, Drawer, Group, Menu, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Link } from 'react-router-dom';
import classes from './Header.module.css';

const sections = [
  { label: 'Degrees', links: [{ to: '/degrees', label: 'See Degrees' }, { to: '/minors', label: 'See Minors' }] },
  { label: 'Employment', links: [{ to: '/employment', label: 'See Outcomes' }] },
  { label: 'Our Team', to: '/team' },
  { label: 'More', links: ['Research', 'Resources', 'News'].map((label) => ({ label, to: '/cs' })) },
  { label: 'Enroll', to: '/cs' },
];

export default function Header() {
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <header className={classes.moveToFront}>
      <div className={classes.header}>
        <Container size="xl">
          <div className={classes.inner}>
            <Link to="/" className={classes.oitFlex} aria-label="OIT home">
              <img src={import.meta.env.BASE_URL + 'images/logo.png'} alt="" width={50} />
              <h1>OIT</h1>
            </Link>
            <Group gap={5} visibleFrom="sm" component="nav" aria-label="Main navigation">
              {sections.map(({ label, to, links }) => links ? (
                <Menu key={label} withinPortal={false}>
                  <Menu.Target><button type="button" className={classes.link}>{label}</button></Menu.Target>
                  <Menu.Dropdown>
                    {links.map((item) => <Menu.Item key={item.label} component={Link} to={item.to}>{item.label}</Menu.Item>)}
                  </Menu.Dropdown>
                </Menu>
              ) : (
                <Link key={label} to={to} className={classes.link}>{label}</Link>
              ))}
            </Group>
            <Burger opened={opened} onClick={toggle} size="sm" hiddenFrom="sm" aria-label="Toggle navigation" />
          </div>
        </Container>
      </div>
      <Drawer opened={opened} onClose={close} title="Navigation" size="xs">
        <Stack component="nav" aria-label="Mobile navigation">
          {sections.flatMap((section) => section.links ?? [section]).map(({ label, to }) => (
            <Link key={label} to={to} className={classes.link} onClick={close}>{label}</Link>
          ))}
        </Stack>
      </Drawer>
    </header>
  );
}
