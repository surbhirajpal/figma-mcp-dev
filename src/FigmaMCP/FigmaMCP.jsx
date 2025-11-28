import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  const handleOpenDetails = () => {
    console.log('Opening details...');
    // Add your navigation or modal logic here
  };

  return (
    <div className="figma-mcp-container">  
      <Card 
        asset={<IconEdit size="24" />} 
        direction="horizontal"
        variant="default"
        padding="600"
        data-node-id="3134:2594"
      >
        <div className="card-body" data-name=".CardBody" data-node-id="3134:2686">
          <TextHeading>New Feature Deployed</TextHeading>
          
          <div className="card-body-section" data-name="section1" data-node-id="3134:2656">
            <Text>
              The latest feature rollout has been successfully deployed to all environments. 
              Users can now explore the new functionality without data loss.
            </Text>
          </div>

          <div className="card-body-section" data-name="section2" data-node-id="3134:2666">
            <Text>Release by Dev Team</Text>
            <div className="card-body-tags" data-name="tags" data-node-id="3134:2668">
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

          <ButtonGroup align="end">
            <Button onPress={handleOpenDetails} variant="primary">
              Open Details
            </Button>
          </ButtonGroup>
        </div>
      </Card>
    </div>
  );
}

export default FigmaMCP;