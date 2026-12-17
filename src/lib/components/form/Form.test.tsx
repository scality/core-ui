import { act, screen, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { Form, FormSection, FormGroup } from './Form.component';

describe('Form', () => {
  it('should submit when pressing Enter on a text input', async () => {
    const onSubmit = jest.fn((e) => e.preventDefault());
    render(
      <Form
        layout={{ kind: 'page', title: 'Test Form' }}
        onSubmit={onSubmit}
        rightActions={<button type="submit">Submit</button>}
      >
        <FormSection>
          <FormGroup
            id="text-field"
            label="Name"
            content={<input type="text" id="text-field" />}
          />
        </FormSection>
      </Form>,
    );

    const input = screen.getByRole('textbox');
    await act(() => userEvent.click(input));
    await act(() => userEvent.keyboard('{Enter}'));

    expect(onSubmit).toHaveBeenCalled();
  });

  it('still submits and keeps fields usable when responsive is enabled', async () => {
    const onSubmit = jest.fn((e) => e.preventDefault());
    render(
      <Form
        layout={{ kind: 'tab' }}
        responsive
        onSubmit={onSubmit}
        rightActions={<button type="submit">Submit</button>}
      >
        <FormSection>
          <FormGroup
            id="name-field"
            label="Name"
            content={<input type="text" id="name-field" />}
          />
        </FormSection>
      </Form>,
    );

    const input = screen.getByRole('textbox');
    await act(() => userEvent.type(input, 'hello'));
    expect(input).toHaveValue('hello');

    await act(() => userEvent.click(screen.getByText('Submit')));
    expect(onSubmit).toHaveBeenCalled();
  });

  /**
   * The separator must stay an ordinary space: the marker is held on the label's
   * last line by its wrapper, so a consumer's assertion on this name keeps matching.
   */
  it.each([
    ['partial', 'User name', true, 'User name *'],
    ['all', 'Description', false, 'Description (optional)'],
  ])('keeps the %s-mode marker in the field accessible name', (requireMode, label, required, expected) => {
    render(
      <Form
        layout={{ kind: 'tab' }}
        requireMode={requireMode as 'all' | 'partial'}
      >
        <FormSection>
          <FormGroup
            id="marker-field"
            label={label}
            required={required}
            content={<input type="text" id="marker-field" />}
          />
        </FormSection>
      </Form>,
    );

    expect(screen.getByRole('textbox')).toHaveAccessibleName(expected);
  });

  /**
   * The accessible name and the default `getByText` normalizer both collapse a
   * trailing space, so read the label's own text with an identity normalizer.
   */
  it('trims a trailing space off the label it renders', () => {
    render(
      <Form layout={{ kind: 'tab' }}>
        <FormSection>
          <FormGroup
            id="spaced-field"
            label="User name "
            required
            content={<input type="text" id="spaced-field" />}
          />
        </FormSection>
      </Form>,
    );

    expect(
      screen.getByText('User name', { normalizer: (text) => text }),
    ).toBeInTheDocument();
  });

  // jsdom has no layout, so the icon's position is out of reach here. What this pins
  // is that moving the icon out of its old wrapper kept it inside its label.
  it('keeps the help affordance inside the label it annotates', () => {
    render(
      <Form layout={{ kind: 'page', title: 'Test Form' }}>
        <FormSection>
          <FormGroup
            id="tls-field"
            label="Enable LDAP Over TLS"
            labelHelpTooltip="Encrypt the connection to the directory server."
            content={<input type="text" id="tls-field" />}
          />
        </FormSection>
      </Form>,
    );

    const help = screen.getByRole('button', {
      name: 'More information about Enable LDAP Over TLS',
    });
    expect(
      screen.getByText('Enable LDAP Over TLS').closest('label'),
    ).toContainElement(help);
  });

  describe('help button name', () => {
    it('names the help button after its label', () => {
      render(
        <Form layout={{ kind: 'tab' }}>
          <FormSection>
            <FormGroup
              id="reset-field"
              label="Failure reset time"
              labelHelpTooltip="How long before failures are forgotten."
              content={<input type="text" id="reset-field" />}
            />
          </FormSection>
        </Form>,
      );

      expect(
        screen.getByRole('button', {
          name: 'More information about Failure reset time',
        }),
      ).toBeInTheDocument();
    });

    it('tells apart several help buttons in one section', () => {
      render(
        <Form layout={{ kind: 'tab' }}>
          <FormSection>
            <FormGroup
              id="reset-field"
              label="Failure reset time"
              labelHelpTooltip="How long before failures are forgotten."
              content={<input type="text" id="reset-field" />}
            />
            <FormGroup
              id="retry-field"
              label="Retry count"
              labelHelpTooltip="How many times to retry."
              content={<input type="text" id="retry-field" />}
            />
          </FormSection>
        </Form>,
      );

      expect(
        screen.getByRole('button', {
          name: 'More information about Failure reset time',
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', {
          name: 'More information about Retry count',
        }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: 'More information', exact: true }),
      ).not.toBeInTheDocument();
    });

    it('leaves a trailing space and the required marker out of the name', () => {
      render(
        <Form layout={{ kind: 'tab' }}>
          <FormSection>
            <FormGroup
              id="user-field"
              label="User name "
              required
              labelHelpTooltip="The login of the account."
              content={<input type="text" id="user-field" />}
            />
          </FormSection>
        </Form>,
      );

      expect(
        screen.getByRole('button', {
          name: 'More information about User name',
          exact: true,
        }),
      ).toBeInTheDocument();
    });
  });

  it('keeps the labelled field visible and usable with responsive shrink', async () => {
    render(
      <Form layout={{ kind: 'tab' }} responsive>
        <FormSection>
          <FormGroup
            id="email-field"
            label="Email"
            content={<input type="text" id="email-field" />}
          />
        </FormSection>
      </Form>,
    );
    expect(screen.getByText('Email')).toBeVisible();
    const input = screen.getByRole('textbox');
    await act(() => userEvent.type(input, 'x@y.z'));
    expect(input).toHaveValue('x@y.z');
  });
});
