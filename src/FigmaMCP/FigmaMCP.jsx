import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  const handleOpenDetails = () => {
    // Handle button press action
    console.log('Open Details clicked');
  };

  return (
    <div>  
        <Card 
          asset={<IconEdit size="24" />} 
          direction="horizontal"
          data-node-id="3134:2594"
          padding="600"
        >
          <TextHeading>New Feature Deployed</TextHeading>
          <div className="card-body" data-node-id="3134:2686">
            <div className="card-body-section" data-node-id="3134:2656">
              <Text>
                The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
              </Text>
            </div>
            <div className="card-body-section" data-node-id="3134:2666">
              <Text>Release by Dev Team</Text>
              <div className="card-body-tags" data-node-id="3134:2668">
                <Tag variant="secondary" scheme="positive" data-node-id="3134:2669">
                  Live
                </Tag>
                <Tag variant="secondary" data-node-id="3134:2670">
                  Update
                </Tag>
                <Tag variant="secondary" data-node-id="3134:2671">
                  Release
                </Tag>
              </div>
            </div>
          </div>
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