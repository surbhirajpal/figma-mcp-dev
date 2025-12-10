import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Flex } from 'layout';
import {TagToggleList, Tag, TextHeading, CheckboxField  } from 'primitives';
import { IconSettings, IconCheck } from 'icons';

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
    asset={<IconSettings size="32" />}
    direction="vertical"
    padding="600"
    variant="stroke"
  >
    <TextHeading>Preferences</TextHeading>
    
    <Flex gap="300">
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
      </Flex>
    <p style={{
      borderBottom: '1px solid ',
    }}></p>
    <CheckboxField
  description="This is a checkbox description"
  isSelected
  label="This is a checkbox"
  onChange={function Hi(){}}
/><CheckboxField
  description="This is a checkbox description"
  isSelected
  label="This is a checkbox"
  onChange={function Hi(){}}
/><CheckboxField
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