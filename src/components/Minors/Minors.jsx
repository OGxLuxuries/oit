import { useState } from 'react';
import { Accordion } from '@mantine/core';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import useApiData from '../../utils/useApiData.js';

export default function Minors() {
  const { data, error } = useApiData('minors/');
  const [selected, setSelected] = useState(null);
  const close = () => setSelected(null);

  if (error) return <p role="alert">Minors are temporarily unavailable.</p>;
  if (!data) return <p role="status">Loading minors…</p>;

  return (
    <div className="full-screen-width">
      <Accordion maw={1000}>
        {data.UgMinors.map((minor) => (
          <Accordion.Item key={minor.name} value={minor.name}>
            <Accordion.Control>{minor.title}</Accordion.Control>
            <Accordion.Panel>
              <p>{minor.description}</p>
              <Button onClick={() => setSelected(minor)}>See Courses</Button>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
      <Dialog open={Boolean(selected)} onClose={close} aria-labelledby="minor-courses-title">
        <DialogTitle id="minor-courses-title">{selected?.title} courses</DialogTitle>
        <DialogContent>
          <ul>{selected?.courses?.map((course) => <li key={course}>{course}</li>)}</ul>
        </DialogContent>
        <DialogActions><Button onClick={close}>Close</Button></DialogActions>
      </Dialog>
    </div>
  );
}
