import { } from 'react-aria-components';

import {Card } from 'compositions';
import {CheckboxField, Tag, TagToggleList, TagToggleGroup, TagToggle} from 'primitives';
import {IconSettings } from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div>  
        <Card
    align="start"
    asset={<IconSettings size="32" />}
    direction="vertical"
    padding="600"
    variant="stroke"
  >
    <div>
      <h1>Preferences</h1>
      <TagToggleGroup>
      <TagToggleList>
         <Tag
        onRemove={function Hi(){}}
        scheme="brand"
        variant="secondary"
      >
        Preferences
      </Tag>
         <Tag
        onRemove={function Hi(){}}
        scheme="brand"
        variant="secondary"
      >
        darkmode
      </Tag>
        
      </TagToggleList>
    </TagToggleGroup>
    </div>
    <div>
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