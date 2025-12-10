import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <div>
      <Card asset={<IconEdit size="24" />} direction="horizontal" variant="stroke" padding="800" className="figma-mcp-card">
        <TextHeading>New Feature Deployed</TextHeading>
        
        <div className="card-body">
          <div className="section1">
            <Text className="text">
              The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
            </Text>
          </div>
          
          <div className="section2">
            <Text className="text">
              Release by Dev Team
            </Text>
            <div className="tags">
              <Tag variant="secondary" scheme="positive">
                Live
              </Tag>
              <Tag variant="secondary">
                Update
              </Tag>
              <Tag variant="secondary">
                Release
              </Tag>
            </div>
          </div>
        </div>
        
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