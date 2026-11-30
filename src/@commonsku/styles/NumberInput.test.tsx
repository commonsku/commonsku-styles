import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import NumberInput from './NumberInput';

describe('NumberInput', () => {
  test('formats on blur and unformats on focus', () => {
    const { getByRole } = render(<NumberInput defaultValue={1234} />);
    const input = getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('1,234');

    fireEvent.focus(input);
    expect(input.value).toBe('1234');

    fireEvent.blur(input);
    expect(input.value).toBe('1,234');
  });

  test('keeps zero through a blur and focus round trip', () => {
    const { getByRole } = render(<NumberInput defaultValue={0} />);
    const input = getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('0');

    fireEvent.focus(input);
    expect(input.value).toBe('0');

    fireEvent.blur(input);
    expect(input.value).toBe('0');
  });
});
