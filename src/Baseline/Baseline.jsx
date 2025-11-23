import { } from 'react-aria-components';

import {Card } from 'compositions';
import {Flex } from 'layout';
import {Button,CheckboxField } from 'primitives';
import {IconStar,IconX } from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
   <div
  style={{
    maxWidth: '600px',
    padding: 'var(--sds-size-space-800)'
  }}
>
  <Card
    align="start"
    asset={<IconStar size="32" />}
    direction="horizontal"
    interactionProps={{
      'aria-label': 'Click this card',
      onPress: function Hi(){}
    }}
    padding="800"
    variant="stroke"
  >
    <div>
      Prefrences
    </div>
    <div
  style={{
    maxWidth: '1200px',
    width: '100%'
  }}
>
  <Flex
    alignPrimary="start"
    alignSecondary="stretch"
    container
    direction="row"

    gap="400"
    type="half"
    wrap
  >
  
    <Button
    variant="neutral"
  type="submit"
>

  Notification
    <IconX />
</Button>
<Button
    variant="neutral"
  type="submit"
>

  Dark Mode
    <IconX />
</Button>
   
    
  </Flex>
</div>
<CheckboxField
  description="Reciving Alerts"
  isSelected
  label="Enable Notification"
  onChange={function Hi(){}}
/>
<CheckboxField
  description="Dark Mode"
 isSelected
  label="Enable Dark Mode"
  onChange={function Hi(){}}
/>
<CheckboxField
  description="Auto Save"
 
  isSelected ={false}
  label="Automatically save your work for 10 minutes"
  onChange={function Hi(){}}
/>

  
    
  </Card>
</div>
  );
}

export default Baseline;