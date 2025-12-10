import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { Flex } from 'layout';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <div>  
        {/* Card Component from Figma */}
        <Card 
          asset={<IconEdit size="24" />} 
          direction="horizontal"
          padding="600"
          variant="stroke"
        >
          <TextHeading>New Feature Deployed</TextHeading>
          
          {/* Card Body Content */}
          <Flex direction="column" gap="600">
            {/* Section 1 - Description */}
            <Flex direction="column" gap="200" style={{ borderBottom: '1px solid var(--sds-color-border-default-default)', paddingBottom: 'var(--sds-size-space-400)' }}>
              <Text>
                The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
              </Text>
            </Flex>
            
            {/* Section 2 - Release Info and Tags */}
            <Flex direction="column" gap="300">
              <Text>Release by Dev Team</Text>
              <Flex gap="300" wrap>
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
            <Button onPress={() => {}} variant="primary">
              Open Details
            </Button>
          </ButtonGroup>
        </Card>
    </div>
  );
}

export default FigmaMCP;