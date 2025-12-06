import { } from 'react-aria-components';
 
import { Card } from 'compositions';
import { Tag, CheckboxGroup, CheckboxField } from 'primitives';
import { IconSettings } from 'icons';
 
import './Baseline.css';
 
const Baseline = () => {
  return (
<Card
      align="center"
      asset={<IconSettings size="32" />}
      direction="vertical"
      padding="600"
      variant="stroke"
>
<div style={{ display: 'flex', gap: '8px' }}>
<Tag scheme="neutral"
        variant="primary" onRemove={function Hi() { }}
>Notification</Tag>
<Tag scheme="neutral"
        variant="primary" onRemove={function Hi() { }}
>Dark Mode</Tag>
 
      </div>
<hr />
<CheckboxGroup
  description="I am a description"
  label="Hello"
  onChange={function Hi(){}}
>
<CheckboxField value="one">
    Value one
</CheckboxField>
<CheckboxField value="two">
    Value two
</CheckboxField>
<CheckboxField value="three">
    Value three
</CheckboxField>
</CheckboxGroup>
<div>
        This is card content that can be customized using the controls below.
</div>
</Card>);
}
 
export default Baseline;