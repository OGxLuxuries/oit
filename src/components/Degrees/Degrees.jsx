import useApiData from "../../utils/useApiData.js";
import { Accordion } from '@mantine/core';
import classes from './Degrees.module.css'

export default function Degrees() {
  const { data: degreesObj, error } = useApiData("degrees/");
    if (error) return <p role="alert">Programs are temporarily unavailable.</p>;
    if (!degreesObj) return <p role="status">Loading degrees…</p>;

    // object to go inside Mantine accordion
    const undergradDegItems = degreesObj.undergraduate.map((item) => (
      <Accordion.Item key={item.degreeName} value={item.title}>
        <Accordion.Control>{item.title}</Accordion.Control>
        <Accordion.Panel>
          <p>{item.description}</p>
          {item.concentrations && (
            <ul>
              {item.concentrations.map((concentration, index) => (
                <li key={index}>{concentration}</li>
              ))}
            </ul>
          )}
        </Accordion.Panel>
      </Accordion.Item>
    ));

    // object to go inside Mantine accordion, filters out data without a title aka the certificates
    const gradDegItems = degreesObj.graduate
  .filter((item) => item.title)  
  .map((item) => (
    <Accordion.Item key={item.degreeName} value={item.title}>
      <Accordion.Control>{item.title}</Accordion.Control>
      <Accordion.Panel>
        <p>{item.description}</p>
        <p>Concentrations: </p>
        {item.concentrations && (
          <ul>
            {item.concentrations.map((concentration, index) => (
              <li key={index}>{concentration}</li>
            ))}
          </ul>
        )}
      </Accordion.Panel>
    </Accordion.Item>
  ));

 


  
    return (
      <>
  
      <div className="full-screen-width">
        <Accordion variant="separated" radius="xl" chevronPosition="left" defaultValue="Degree">
          <div className={classes.accordionText}>
          {undergradDegItems}
          </div>
        
      </Accordion>
      <hr />
      <Accordion variant="separated" radius="xl" chevronPosition="left" defaultValue="Degree">
      <div className={classes.accordionText}>
          {gradDegItems}
          </div>
      </Accordion>
      
      <div className={classes.certs}>
      {
        degreesObj.graduate.filter((item) => item.availableCertificates).map((item) => (
          <div  key={item.degreeName}>
          <h2>{item.degreeName}</h2>
          <ul className={classes.noBullet}>
            {item.availableCertificates.map((certificate, index) => (
              <li key={index}>{certificate}</li>
            ))}
          </ul>
        </div>
        ))
      }
      </div>
      
      </div>
      </>
      
      
    );

      
  

}
