import { } from 'react-aria-components';

import { Card } from 'compositions';
import { CheckboxField, TagButton } from 'primitives';
import { IconSettings } from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div
      style={{
        maxWidth: '600px',
        padding: 'var(--sds-size-space-800)',
      }}
    >
      <Card
        align="start"
        asset={<IconSettings size="32" />}
        direction="vertical"
        padding="600"
        variant="stroke"
      >
        <div style={{ display: 'flex', width: '80%', flexDirection: 'column', alignSelf: 'end', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'row', gap: '16px' }}>
          
          <TagButton
            onPress={function Hi(){}}
            scheme="brand"
            variant="primary"
          >
            Clickable Tag
          </TagButton>

          <TagButton
            onPress={function Hi(){}}
            scheme="brand"
            variant="primary"
          >
            Clickable Tag
          </TagButton>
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
        </div>
      </Card>
    </div>
  );
}

export default Baseline;