import { } from 'react-aria-components';

import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  const handleOpenDetails = () => {
    console.log('Open Details clicked');
  };

  return (
    <div className="figma-mcp-container">  
      <Card 
        asset={<IconEdit size="24" />} 
        direction="horizontal"
        padding="600"
        variant="default"
      >
        <TextHeading>New Feature Deployed</TextHeading>
        <Text>
          <div className="card-body-content">
            <div className="section-1">
              <Text>
                The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
              </Text>
            </div>
            <div className="section-2">
              <Text>Release by Dev Team</Text>
              <div className="tags">
                <Tag variant="secondary" scheme="positive">Live</Tag>
                <Tag variant="secondary" scheme="neutral">Update</Tag>
                <Tag variant="secondary" scheme="neutral">Release</Tag>
              </div>
            </div>
          </div>
        </Text>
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