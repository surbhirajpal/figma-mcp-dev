import { } from 'react-aria-components';

import {Card } from 'compositions';
import {TextHeading } from 'primitives';
import {IconSettings   } from 'icons';

import './Baseline.css';
import { Children } from 'react';

const Baseline = () => {
  return (
    <div>  
     <Card
    align="start"
    asset={<IconSettings size="32" />}
    direction="vertical"
    padding="600"
    variant="stroke"
  > <TextHeading>Preferences </TextHeading>  

  </Card>
    </div>
  );
}

export default Baseline;