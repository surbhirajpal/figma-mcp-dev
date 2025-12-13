import { Text, Tag } from 'primitives';
import './CardBody.css';

/**
 * CardBody component displays detailed content sections with text and tags.
 * 
 * @param {Object} props - Component props
 * @param {string} props.description - Main description text
 * @param {string} props.releaseInfo - Release information text
 * @param {Array<{label: string, variant?: string, scheme?: string}>} props.tags - Array of tag objects
 */
const CardBody = ({ description, releaseInfo, tags = [] }) => {
  return (
    <div className="card-body">
      <div className="card-body-section card-body-section-bordered">
        <Text className="card-body-description">
          {description}
        </Text>
      </div>
      
      <div className="card-body-section">
        <Text className="card-body-release-info">
          {releaseInfo}
        </Text>
        
        {tags.length > 0 && (
          <div className="card-body-tags">
            {tags.map((tag, index) => (
              <Tag 
                key={index}
                variant={tag.variant || "secondary"}
                scheme={tag.scheme}
              >
                {tag.label}
              </Tag>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CardBody;
