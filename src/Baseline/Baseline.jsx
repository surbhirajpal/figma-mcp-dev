import { } from 'react-aria-components';

import {Card } from 'compositions';
import { } from 'primitives';
import { IconSettings} from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div>  
        {
          <div
        style={{
          maxWidth: '600px',
          padding: 'var(--sds-size-space-800)'
        }}
      >
        <Card
          align="start"
          asset={<IconSettings size="32" />}
          direction="vertical"
          padding="600"
          variant="stroke"
        >
          <div>
            <Card
          align="start"
          asset={<IconSettings size="32" />}
          direction="vertical"
          padding="600"
          variant="stroke"
        >
                    <div>
          Preferences
                    </div>

          </Card>

          </div>
        </Card>
      </div>
      }
    </div>
  );
}

export default Baseline;