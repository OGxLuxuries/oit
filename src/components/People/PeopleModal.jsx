import { useId, useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import PropTypes from 'prop-types';
import './People.css';

export default function PeopleModal({ person }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>{person.name}</Button>
      <Dialog open={open} onClose={close} aria-labelledby={titleId}>
        <DialogTitle id={titleId}>{person.name}</DialogTitle>
        <DialogContent>
          <p>{person.title}</p>
          {person.tagline && <p>{person.tagline}</p>}
          {person.imagePath && <img src={person.imagePath} alt={person.name} width={100} />}
          {person.interestArea && <p>Interest areas: {person.interestArea}</p>}
          {person.office && <p>Office: {person.office}</p>}
          {person.phone && <p>Phone: <a href={'tel:' + person.phone}>{person.phone}</a></p>}
          {person.email && <p>Email: <a href={'mailto:' + person.email}>{person.email}</a></p>}
          {person.website && <p><a href={person.website} target="_blank" rel="noopener noreferrer">Website</a></p>}
          {person.twitter && <p><a href={person.twitter.startsWith('https://') ? person.twitter : 'https://twitter.com/' + person.twitter} target="_blank" rel="noopener noreferrer">Twitter</a></p>}
          {person.facebook && <p><a href={person.facebook.startsWith('https://') ? person.facebook : 'https://facebook.com/' + person.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></p>}
        </DialogContent>
        <DialogActions><Button onClick={close}>Close</Button></DialogActions>
      </Dialog>
    </>
  );
}

PeopleModal.propTypes = {
  person: PropTypes.shape({
    name: PropTypes.string.isRequired,
    title: PropTypes.string,
    tagline: PropTypes.string,
    imagePath: PropTypes.string,
    interestArea: PropTypes.string,
    office: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
    website: PropTypes.string,
    twitter: PropTypes.string,
    facebook: PropTypes.string,
  }).isRequired,
};
