import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import InputStepper from './InputStepper';

function renderStepper(props: React.ComponentProps<typeof InputStepper>) {
  const onChange = jest.fn();
  const utils = render(<InputStepper onChange={onChange} {...props} />);
  const [decrement, increment] = utils.getAllByRole('button');
  const input = utils.getByRole('textbox') as HTMLInputElement;
  return { ...utils, onChange, decrement, increment, input };
}

describe('InputStepper', () => {
  test('increments a value shown with a thousands separator', () => {
    const { input, increment, onChange } = renderStepper({ initialValue: 1234 });
    expect(input.value).toBe('1,234');

    fireEvent.click(increment);

    expect(onChange).toHaveBeenLastCalledWith(1235);
    expect(input.value).toBe('1235');
  });

  test('decrements a value shown with a thousands separator', () => {
    const { decrement, onChange } = renderStepper({ initialValue: 2500 });

    fireEvent.click(decrement);

    expect(onChange).toHaveBeenLastCalledWith(2499);
  });

  test('allows decrementing a large value that is above min', () => {
    const { decrement, onChange } = renderStepper({ initialValue: 1500, min: 1000 });

    fireEvent.click(decrement);

    expect(onChange).toHaveBeenLastCalledWith(1499);
  });

  test('does not increment past max when the value is formatted', () => {
    const { increment, onChange } = renderStepper({ initialValue: 1000, max: 1000 });

    fireEvent.click(increment);

    expect(onChange).not.toHaveBeenCalled();
  });

  test('steps a value formatted with currency localeOptions', () => {
    const { input, increment, onChange } = renderStepper({
      initialValue: 5,
      localeOptions: { style: 'currency', currency: 'USD' },
    });
    expect(input.value).toBe('$5.00');

    fireEvent.click(increment);

    expect(onChange).toHaveBeenLastCalledWith(6);
  });

  test('steps a value the user typed and then blurred', () => {
    const { input, increment, onChange } = renderStepper({ initialValue: 0 });

    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: '3000' } });
    fireEvent.blur(input);
    expect(input.value).toBe('3,000');

    fireEvent.click(increment);

    expect(onChange).toHaveBeenLastCalledWith(3001);
  });

  test('increments from zero', () => {
    const { increment, onChange } = renderStepper({ initialValue: 0 });

    fireEvent.click(increment);

    expect(onChange).toHaveBeenLastCalledWith(1);
  });

  test('does not decrement below the default min of zero', () => {
    const { decrement, onChange } = renderStepper({ initialValue: 0 });

    fireEvent.click(decrement);

    expect(onChange).not.toHaveBeenCalled();
  });

  test('steps negative values within range', () => {
    const { increment, decrement, onChange } = renderStepper({ initialValue: -5, min: -20, max: 20 });
    // onChangeNumber reports negative numbers as strings, so compare numerically.
    const lastValue = () => Number(onChange.mock.calls[onChange.mock.calls.length - 1][0]);

    fireEvent.click(increment);
    expect(lastValue()).toBe(-4);

    fireEvent.click(decrement);
    expect(lastValue()).toBe(-5);
  });

  test('steps small values as before', () => {
    const { increment, onChange } = renderStepper({ initialValue: 6, min: 6, max: 20 });

    fireEvent.click(increment);

    expect(onChange).toHaveBeenLastCalledWith(7);
  });
});
