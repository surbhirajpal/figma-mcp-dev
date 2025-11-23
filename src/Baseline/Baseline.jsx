import { } from 'react-aria-components';

import {Card } from 'compositions';
import { } from 'primitives';
import {IconSettings } from 'icons';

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
    interactionProps={{
      'aria-label': 'Click this card',
      onPress: function Hi(){}
    }}
    padding="600"
    variant="stroke"
  >
    <div>
      This is card content that can be customized using the controls below.
    </div>
          <Tag
        scheme="brand"
        variant="secondary"
      >
        Secondary
      </Tag>
      
  </Card>
  \
</div>


    </div>
  );
}

export default Baseline;