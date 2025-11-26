import {} from "react-aria-components";

import { Card } from "compositions";
import { IconSettings } from "icons";
import { Flex } from "layout";
import {
  MenuSeparator,
  Tag,
  TextHeading,
  CheckboxGroup,
  CheckboxField,
} from "primitives";

import "./Baseline.css";

const Baseline = () => {
  return (
    <div
      style={{
        maxWidth: "600px",
        padding: "var(--sds-size-space-800)",
      }}
    >
      <Card
        align="start"
        asset={<IconSettings size="32" />}
        direction="horizontal"
        padding="600"
        variant="slot"
      >
        <div>
          <TextHeading>Preferences</TextHeading>
          <Flex gap="300">
            <Tag scheme="neutral" variant="primary" removable>
              Notification
            </Tag>
            <Tag scheme="neutral" variant="primary" removable>
              Dark Mode
            </Tag>
          </Flex>
          <MenuSeparator />
          <CheckboxGroup>
            <CheckboxField value="one">Value one</CheckboxField>
            <CheckboxField value="two">Value two</CheckboxField>
            <CheckboxField value="three">Value three</CheckboxField>
          </CheckboxGroup>
        </div>
      </Card>
    </div>
  );
};

export default Baseline;
