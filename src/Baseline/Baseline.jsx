import { } from 'react-aria-components';

import {Card } from 'compositions';
import { Tag,CheckboxField} from 'primitives';
import {IconSettings } from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div>  
        {/* Baseline Component */}
        <div
  style={{
    maxWidth: '400px',
    padding: 'var(--sds-size-space-800)'
  }}
>
  <Card
    align="start"
    asset={<IconSettings size="24" />}
    direction="vertical"
    padding="300"
    variant="stroke"
  >
    <div>
      <div>
        <Tag
      scheme="brand"
      variant="primary"
    >
      notifications
    </Tag>
    <Tag
      scheme="brand"
      variant="primary"
    >
      Dark Mode
    </Tag>
       </div>
      <CheckboxField
  description="This is a checkbox description"
  isSelected
  label="Enable notifications"
  onChange={function Hi(){}}

/>

<CheckboxField
  description="This is a checkbox description"
  isSelected
  label="Dark Mode"
  onChange={function Hi(){}}
/>

<CheckboxField
  description="This is a checkbox description"
  
  label="Auto Save"
  onChange={function Hi(){}}
/>

    </div>
  </Card>
</div>
    </div>
  );
}

export default Baseline;