import { } from 'react-aria-components';

import { Card} from 'compositions';
import {TextHeading, Tag, CheckboxField } from 'primitives';
import {IconStar } from 'icons';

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


    <div>
      <TextHeading>Prefrences</TextHeading>
      <Tag
       onRemove={function Hi(){}}
        scheme="brand"
        variant="secondary"
      >
        Notification
      </Tag>
      <Tag style={{ marginLeft: '8px' }}
       onRemove={function Hi(){}}
        scheme="brand"
        variant="secondary"
      >
        Dark mode
      </Tag>
      <div>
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
      </div>
      
    </div>
  </Card>
</div>
  );
}

export default Baseline;