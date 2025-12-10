import { TagGroup } from 'react-aria-components';

import { Card} from 'compositions';
import { Flex } from 'layout';
import {TextHeading, Tag} from 'primitives';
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
    padding="600"
    variant="stroke"
  >
    <div>
      <TextHeading>Preferences</TextHeading>
    <Flex
      gap="300"
      wrap
    >

      <Tag
        onRemove={function Hi(){}}
        scheme="neutral"
        variant="primary"
      >
       
      Notifications
    </Tag>
    <Tag
        onRemove={function Hi(){}}
        scheme="neutral"
        variant="primary"
      >
       
      Dark Mode
    </Tag>
    </Flex>
    </div>
  </Card>
</div>
    </div>
  );
}

export default Baseline;