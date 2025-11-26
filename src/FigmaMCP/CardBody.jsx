import { Tag, Text } from 'primitives';
import './CardBody.css';

const CardBody = () => {
  return (
    <div className="card-body">
      <div className="card-body-section1">
        <Text>
          The latest feature rollout has been successfully deployed to all environments. Users can now explore the new functionality without data loss.
        </Text>
      </div>
      <div className="card-body-section2">
        <Text>
          Release by Dev Team
        </Text>
        <div className="card-body-tags">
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
  );
};

export default CardBody;
