import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Tag, TextHeading } from 'primitives';
import { IconSettings } from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div>
      {/* Baseline Component */}
      <Card
        align="start"
        asset={<IconSettings size="32" />}
        direction="horizontal"
        padding="600"
        variant="stroke"
      >
        <TextHeading>Preferences</TextHeading>
        <div style={{ display: "flex", gap: "8px" }} >
          <Tag
            onRemove={function Hi() { }}
            scheme="neutral"
            variant="primary"
          >
            Notification
          </Tag>
          <Tag
            onRemove={function Hi() { }}
            scheme="neutral"
            variant="primary"
          >
            Dark Mode
          </Tag>
        </div>
        <CheckboxGroup
          description="I am a description"
          label="Hello"
          onChange={function Hi() { }}
        >
          <CheckboxField value="one">
            This is the checkbox
          </CheckboxField>
          <CheckboxField value="two">
            Value two
          </CheckboxField>
          <CheckboxField value="three">
            Value three
          </CheckboxField>
        </CheckboxGroup>
      </Card>
    </div>
  );
}

export default Baseline;