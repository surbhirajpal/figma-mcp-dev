import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  const handleOpenDetails = () => {
    console.log('Open Details clicked');
  };

  const handleTopAction = () => {
    console.log('Top action clicked');
  };

  return (
    <div className="figma-mcp-container">  
        {/* Card Component converted from Figma */}
        <Card 
          asset={<IconEdit size="24" />} 
          direction="horizontal"
          data-node-id="3134:2594"
        >
          <ButtonGroup align="end">
            <Button onPress={handleTopAction} variant="subtle">
              Settings
            </Button>
          </ButtonGroup>
          
          <div className="cardbody" data-name=".CardBody" data-node-id="3134:2686">
            <div className="cardbody-section1" data-name="section1" data-node-id="3134:2656">
              <Text data-node-id="3134:2665">
                The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
              </Text>
            </div>
            <div className="cardbody-section2" data-name="section2" data-node-id="3134:2666">
              <Text data-node-id="3134:2667">
                Release by Dev Team
              </Text>
              <div className="cardbody-tags" data-name="tags" data-node-id="3134:2668">
                <Tag variant="secondary" scheme="positive" data-node-id="3134:2669">
                  Live
                </Tag>
                <Tag variant="secondary" data-node-id="3134:2670">Update</Tag>
                <Tag variant="secondary" data-node-id="3134:2671">Release</Tag>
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