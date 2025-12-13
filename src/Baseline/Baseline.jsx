import { } from 'react-aria-components';

import { Card} from 'compositions';
import {TagToggleGroup, TagToggleList, TagToggle, Button } from 'primitives';
import { } from 'layout';
import {IconStar } from 'icons';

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
    asset={<IconStar size="32" />}
    direction="vertical"
    padding="600"
    variant="stroke"
  >
    <h1>
      This is card content that can be customized using the controls below.
    </h1>
    <hr/>
    <h4></h4>Release for Dev

    <TagToggleGroup
          defaultSelectedKeys={[
            'option1'
          ]}
          selectionMode="single"
          style={{ backgroundColor: 'grey' }}
        >
          <TagToggleList>
            <TagToggle id="option1">
              Option 1
            </TagToggle>
            <TagToggle id="option2">
              Option 2
            </TagToggle>
            <TagToggle id="option3">
              Option 3
            </TagToggle>
          </TagToggleList>
        </TagToggleGroup>

        <Button variant="primary">
    Submit
  </Button>

  </Card>
</div>
    </div>
  );
}

export default Baseline;