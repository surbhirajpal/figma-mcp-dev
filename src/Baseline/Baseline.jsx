import { } from 'react-aria-components';

import {Card } from 'compositions';
import { TextHeading} from 'primitives';
import { } from 'layout';
import {IconStar } from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div>
     <div
  style={{
    width: '504px',
    height: '366px',
    padding: 'var(--sds-size-space-800)',
    border: '1px solid grey',
    borderRadius: '8px',
  }}
>
  <Card
    asset={<Settings size="32" />}
    direction="vertical"
    padding="600"
    variant="default"
  >
              <TextHeading>Preferences</TextHeading>

  </Card>
</div>
    </div>
  );
}

export default Baseline;