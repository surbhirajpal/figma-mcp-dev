import { } from 'react-aria-components';

import {Card } from 'compositions';
import { TextHeading, Tag, CheckboxField} from 'primitives';
import { } from 'layout';
import { IconStar} from 'icons';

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
    padding="600"
    variant="stroke"
    >
    <TextHeading>Preferences</TextHeading>
    <div style={{ display: 'flex', gap: '8px' }}>
      <Tag
        onRemove={function Hi(){}}
        scheme="neutral"
        variant="primary"
      >
        Primary
      </Tag>
      <Tag
        onRemove={function Hi(){}}
        scheme="neutral"
        variant="primary"
      >
        Primary
      </Tag>
    </div>
  
      <CheckboxField
  description="This is a checkbox description"
  isSelected
  label="This is a checkbox"
  onChange={function Hi(){}}
/>
<CheckboxField
  description="This is a checkbox description"
  isSelected
  label="This is a checkbox"
  onChange={function Hi(){}}
/>
<CheckboxField
  description="This is a checkbox description"
  isSelected
  label="This is a checkbox"
  onChange={function Hi(){}}
/>
  </Card>
</div>
  );
}

export default Baseline;