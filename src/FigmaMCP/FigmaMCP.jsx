import { Card } from 'compositions';
import { Text, TextHeading, Button, ButtonGroup, Tag } from 'primitives';
import { IconEdit } from 'icons';

import './FigmaMCP.css';

const FigmaMCP = () => {
  return (
    <Card asset={<IconEdit size="24" />} direction="horizontal" padding="800">
      <TextHeading>New Feature Deployed</TextHeading>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
        <div style={{ borderBottom: '1px solid var(--sds-color-border-default-default)', paddingBottom: '16px', marginBottom: '0' }}>
          <Text elementType="p" style={{ color: 'var(--sds-color-text-default-secondary)' }}>
            The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
          </Text>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Text elementType="p">
            Release by Dev Team
          </Text>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Tag variant="secondary" scheme="positive">Live</Tag>
            <Tag variant="secondary">Update</Tag>
            <Tag variant="secondary">Release</Tag>
          </div>
        </div>
      </div>
      <ButtonGroup align="end">
        <Button variant="primary">
          Open Details
        </Button>
      </ButtonGroup>
    </Card>
  );
}

export default FigmaMCP;