import { } from 'react-aria-components';

import { } from 'compositions';
import { } from 'primitives';
import { } from 'layout';
import { } from 'icons';

import './Baseline.css';

const Baseline = () => {
  return (
    <div>
      {/* Baseline Component */}
      <CheckboxGroup
        description="I am a description"
        label="Hello"
        onChange={function Hi() { }}
      >
        <CheckboxField value="one">
          Value one
        </CheckboxField>
        <CheckboxField value="two">
          Value two
        </CheckboxField>
        <CheckboxField value="three">
          Value three
        </CheckboxField>
      </CheckboxGroup>
    </div>
  );
}

export default Baseline;