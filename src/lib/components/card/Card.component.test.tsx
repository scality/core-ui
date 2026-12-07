import { fireEvent, render as rtlRender, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { ReactElement } from 'react';
import { CoreUiThemeProvider } from '../coreuithemeprovider/CoreUiThemeProvider';
import { coreUIAvailableThemes } from '../../style/theme';
import { Card } from './Card.component';

const render = (ui: ReactElement) =>
  rtlRender(
    <CoreUiThemeProvider theme={coreUIAvailableThemes.darkRebrand}>
      {ui}
    </CoreUiThemeProvider>,
  );

describe('Card', () => {
  describe('without an onClick handler', () => {
    it('does not raise an error when Space or Enter is pressed inside it', async () => {
      const onWindowError = jest.fn((event: ErrorEvent) =>
        event.preventDefault(),
      );
      window.addEventListener('error', onWindowError);

      try {
        render(
          <Card>
            <input aria-label="Name" />
          </Card>,
        );
        screen.getByLabelText('Name').focus();

        await userEvent.keyboard(' ');
        await userEvent.keyboard('{Enter}');

        expect(onWindowError).not.toHaveBeenCalled();
      } finally {
        window.removeEventListener('error', onWindowError);
      }
    });
  });

  describe('with an onClick handler', () => {
    it('lets a nested input receive typed spaces without activating the card', async () => {
      const onClick = jest.fn();
      render(
        <Card onClick={onClick}>
          <input aria-label="Name" />
        </Card>,
      );
      const input = screen.getByLabelText('Name');

      input.focus();
      await userEvent.type(input, 'a b', { skipClick: true });

      expect(input).toHaveValue('a b');
      expect(onClick).not.toHaveBeenCalled();
    });

    it('lets a nested button be activated with Enter', async () => {
      const childOnClick = jest.fn();
      render(
        <Card onClick={jest.fn()}>
          <button type="button" onClick={childOnClick}>
            Inner action
          </button>
        </Card>,
      );

      screen.getByText('Inner action').focus();
      await userEvent.keyboard('{Enter}');

      expect(childOnClick).toHaveBeenCalledTimes(1);
    });

    it('calls onClick once for each of Space and Enter when the card is focused', async () => {
      const onClick = jest.fn();
      render(
        <Card onClick={onClick} data-testid="card">
          Content
        </Card>,
      );

      screen.getByRole('button').focus();

      await userEvent.keyboard(' ');
      expect(onClick).toHaveBeenCalledTimes(1);

      await userEvent.keyboard('{Enter}');
      expect(onClick).toHaveBeenCalledTimes(2);
    });
  });

  describe('when disabled', () => {
    it('is not exposed as a button and ignores Space and Enter', () => {
      const onClick = jest.fn();
      render(
        <Card onClick={onClick} disabled data-testid="card">
          Content
        </Card>,
      );

      expect(screen.queryByRole('button')).not.toBeInTheDocument();

      const card = screen.getByTestId('card');
      fireEvent.keyDown(card, { key: ' ' });
      fireEvent.keyDown(card, { key: 'Enter' });

      expect(onClick).not.toHaveBeenCalled();
    });
  });
});
