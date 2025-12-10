import { } from 'react-aria-components';

import { Card } from 'compositions';
import { TextHeading, Tag } from 'primitives';
import { IconSettings } from 'icons';
import { Flex } from 'layout';

import './Baseline.css';

const Baseline = () => {
  return (
    <Card
      align="start"
      asset={<IconSettings size="32" />}
      direction="horizontal"
      padding="600"
      variant="stroke"
    >
      <Flex
        alignPrimary="start"
        alignSecondary="stretch"
        container
        direction="row"
        gap="200"
        type="third"
        wrap
      >

        <TextHeading>Preferences</TextHeading>

        <Flex
          gap="300"
          wrap
        >
          <Tag
            onRemove={function Hi() { }}
            scheme="brand"
            variant="secondary"
          >
            Notification
          </Tag>
          <Tag
            onRemove={function Hi() { }}
            scheme="brand"
            variant="secondary"
          >
            Dark Mode          </Tag>
        </Flex>

        <div style={{


          padding: 'var(--sds-size-space-200) var(--sds-size-space-400)'
        }}>
          <hr 
          />
        </div>
        <div>
          <div>lorem</div>
          <div>ipsum</div>
          <div>dolor</div>
        </div>

      </Flex>
    </Card>
  );
}

export default Baseline;