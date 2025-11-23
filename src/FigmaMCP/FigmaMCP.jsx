import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <Card 
      className="figma-mcp-card"
      asset={<IconEdit size="24" />} 
      direction="horizontal"
      padding="600"
      data-node-id="3134:2594"
    >
      <TextHeading>New Feature Deployed</TextHeading>
      
      {/* CardBody content: 302x188px */}
      <div className="card-body" data-name=".CardBody" data-node-id="3134:2686">
        {/* Section 1: Description with border bottom */}
        <div className="card-section section1" data-name="section1" data-node-id="3134:2656">
          <Text data-node-id="3134:2665">
            The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
          </Text>
        </div>
        
        {/* Section 2: Release info and tags */}
        <div className="card-section section2" data-name="section2" data-node-id="3134:2666">
          <p className="section2-label" data-node-id="3134:2667">
            Release by Dev Team
          </p>
          <div className="tags-container" data-name="tags" data-node-id="3134:2668">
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
      
      {/* Button Group at bottom */}
      <ButtonGroup align="end">
        <Button onPress={() => {}} variant="primary">
          Open Details
        </Button>
      </ButtonGroup>
    </Card>
  );
}

export default FigmaMCP;