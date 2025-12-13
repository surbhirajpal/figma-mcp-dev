import { } from 'react-aria-components';

import { Card} from 'compositions';
import { } from 'primitives';
import { } from 'layout';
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
  </Card>
</div>

    </div>
  );
}

export default Baseline;