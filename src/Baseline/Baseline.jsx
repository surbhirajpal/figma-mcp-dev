import { TagGroup } from 'react-aria-components';

import { Card,  } from 'compositions';
import { Tag, CheckboxField } from 'primitives';
import { IconSettings, IconX } from 'icons';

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
    <div>
      This is card content that can be customized using the controls below.
    </div>
    <TagGroup>
      <Tag variant="secondary" scheme="neutral">Notification<IconX size="16" /></Tag>
      <Tag variant="secondary" scheme="neutral">Dark Mode<IconX size="16" /></Tag>
    </TagGroup>
    <CheckboxField label="Enable Notifications" />
<CheckboxField label="Dark Mode" />
<CheckboxField label="Auto Save" />
  </Card>
</div>
    </div>
  );
}

export default Baseline;