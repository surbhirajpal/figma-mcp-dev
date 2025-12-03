import { } from 'react-aria-components';

import { Card} from 'compositions';
import {TextHeading, Tag, CheckboxField } from 'primitives';
import {IconSettings } from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div>  
        {/* Baseline Component */}
        <div
  style={{
    maxWidth: '600px',
    padding: 'var(--sds-size-space-800)'
  }}
>
  <Card
    align="start"
    asset={<IconSettings size="32" />}
    direction="horizontal"
    padding="600"
    variant="stroke"
  >
     <TextHeading>Performance</TextHeading>
     <div style={{ display: 'flex', gap: '8px' }}>
     <Tag
        onRemove={function Hi(){}}
        scheme="brand"
        variant="secondary"
      >
        Notification
      </Tag>
      <Tag
        onRemove={function Hi(){}}
        scheme="brand"
        variant="secondary"
      >
        Dark Mode
      </Tag>
      </div>
      <hr />
      <CheckboxField
  description="Receive alerts and updates in real time."
  isSelected
  label="Enable Notifications"
  onChange={function Hi(){}}
/>
<CheckboxField
  description="Switch to a dark color theme for better focus."
  isSelected
  label="Dark Mode"
  onChange={function Hi(){}}
/>
<CheckboxField
  description="Automatically save your work every 10 minutes."
  label="Auto Save"
  onChange={function Hi(){}}
/>
  </Card>
</div>
    </div>
  );
}

export default Baseline;