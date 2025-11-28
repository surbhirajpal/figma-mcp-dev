import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';
import { Flex } from 'layout';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <div>  
      <Card 
        asset={<IconEdit size="24" />} 
        direction="horizontal"
        padding="600"
        variant="stroke"
        style={{ width: '400px', height: '351px' }}
      >
        <TextHeading>New Feature Deployed</TextHeading>
        
        <Flex direction="column" gap="400">
          <Flex direction="column" gap="200" style={{ borderBottom: '1px solid var(--sds-color-border-default-default)', paddingBottom: 'var(--sds-size-space-400)' }}>
            <Text>
              The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
            </Text>
          </Flex>
          
          <Flex direction="column" gap="200">
            <Text>Release by Dev Team</Text>
            <Flex gap="300" alignSecondary="center">
              <Tag variant="secondary" scheme="positive">
                Live
              </Tag>
              <Tag variant="secondary">
                Update
              </Tag>
              <Tag variant="secondary">
                Release
              </Tag>
            </Flex>
          </Flex>
        </Flex>
        
        <ButtonGroup align="end">
          <Button variant="primary" onPress={() => {}}>
            Open Details
          </Button>
        </ButtonGroup>
      </Card>
    </div>
  );
}

export default FigmaMCP;