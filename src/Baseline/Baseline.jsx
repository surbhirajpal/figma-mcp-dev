import { } from 'react-aria-components';

import {Card} from 'compositions';
import {Tag,CheckboxField} from 'primitives';
import {IconStar} from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div>  
      <div
  style={{
    maxWidth: '600px',
    padding: 'var(--sds-size-space-800)'
  }}
>
  <Card
    align="start"
    asset={<IconStar size="32" />}
    direction="vertical"
    padding="600"
    variant="stroke"
  >
    <div>
      This is card content that can be customized using the controls below.
    </div>
    <Tag
        scheme="brand"
        variant="secondary"
        onRemove={function Hi(){}}
      >
        Secondary
      </Tag>
      <Tag
        scheme="brand"
        variant="secondary"
        onRemove={function Hi(){}}
      >
        Secondary
      </Tag>
      <hr/>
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
    </div>
  );
}

export default Baseline;