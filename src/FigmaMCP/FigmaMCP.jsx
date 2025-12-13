import { Card } from 'compositions';
import { Button, ButtonGroup, Text, TextHeading, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const CardComponent = () => {
  return (
    <Card 
      direction="horizontal" 
      variant="stroke" 
      padding="600"
      asset={<IconEdit size="24" />}
    >
      <div className="card-text">
        <TextHeading>New Feature Deployed</TextHeading>
        
        <div className="card-body">
          <div className="section1">
            <Text>
              The latest feature rollout has been successfully deployed to all environments. 
              Users can now explore the new functionality without data loss.
            </Text>
          </div>
          
          <div className="section2">
            <Text lineHeight="single">Release by Dev Team</Text>
            <div className="tags">
              <Tag scheme="positive" variant="secondary">Live</Tag>
              <Tag scheme="neutral" variant="secondary">Update</Tag>
              <Tag scheme="neutral" variant="secondary">Release</Tag>
            </div>
          </div>
        </div>
      </div>
      
      <ButtonGroup align="end">
        <Button variant="primary">Open Details</Button>
      </ButtonGroup>
    </Card>
  );
}

const FigmaMCP = () => {
  return (
    <div className="figma-mcp-container">  
      <CardComponent />
    </div>
  );
}

export default FigmaMCP;