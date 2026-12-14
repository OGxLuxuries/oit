import { TabPane, Tab } from 'semantic-ui-react'
import useApiData from '../../utils/useApiData.js'
import PeopleGroup from './PeopleGroup'
import './People.css'



const Tabs = () => {
  const { data: peopleObj, error } = useApiData('people/');
  if (error) return <p role="alert">The directory is temporarily unavailable.</p>;
  if (!peopleObj) return <p role="status">Loading people…</p>;

  const panes = [
    { menuItem: 'Faculty', render: () => <TabPane><PeopleGroup title="faculty" obj={peopleObj.faculty ?? []} /></TabPane> },
    { menuItem: 'Staff', render: () => <TabPane><PeopleGroup title="staff" obj={peopleObj.staff ?? []} /></TabPane> },
    
  ]

  return (
    <>
    <h1>{peopleObj.title}</h1>
    <h2>{peopleObj.subTitle}</h2>
    <Tab panes={panes} />
    
    
    </>
    

  )
  
  
}




export default Tabs