import { useState } from 'react';

export function DropdownCellRenderer(props: any) {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  const [selectedOption, setSelectedOption] = useState(
    options.find(option => option.value === props.value)
  );

  const handleChange = (selectedOption: any) => {
    setSelectedOption(selectedOption);
    props.setValue(selectedOption.value);
  };

  return (
    props.data && props.data.orgHierarchy && props.data.name ? <select onChange={handleChange} value={selectedOption?.value}>
        {options.map(option => (
            <option key={option.value} value={option.value}>
            {option.label}
            </option>
        ))}
    </select> : null
  );
};

