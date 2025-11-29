import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';
import { Flex } from 'layout';

import './FigmaMCP.css';

const FigmaMCP = () => {
  const handleOpenDetails = () => {
    console.log('Open Details clicked');
  };

  return (
    <div>  
        <Card asset={<IconEdit size="24" />} direction="horizontal">
          <TextHeading>New Feature Deployed</TextHeading>
          <Flex direction="column" gap="400">
            {/* Section 1: Description */}
            <div className="card-section-border">
              <Text>
                The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
              </Text>
            </div>
            
            {/* Section 2: Release info and tags */}
            <Flex direction="column" gap="200">
              <Text>Release by Dev Team</Text>
              <Flex direction="row" gap="200">
                <Tag variant="secondary" scheme="positive">
                  Live
                </Tag>
                <Tag variant="secondary" scheme="neutral">
                  Update
                </Tag>
                <Tag variant="secondary" scheme="neutral">
                  Release
                </Tag>
              </Flex>
            </Flex>
          </Flex>
          <ButtonGroup align="end">
            <Button onPress={handleOpenDetails} variant="primary">
              Open Details
            </Button>
          </ButtonGroup>
        </Card>
    </div>
  );
}

export default FigmaMCP;